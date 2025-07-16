from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from openai import OpenAI
import os
from dotenv import load_dotenv
import boto3
import uuid

# Load environment variables
load_dotenv()

# Initialize OpenAI client
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# AWS credentials
AWS_ACCESS_KEY_ID = os.getenv("AWS_ACCESS_KEY_ID")
AWS_SECRET_ACCESS_KEY = os.getenv("AWS_SECRET_ACCESS_KEY")
AWS_REGION = os.getenv("AWS_REGION")
S3_BUCKET = os.getenv("S3_BUCKET")  # Read from environment variables

print(f"🚀 Server starting with S3 bucket: {S3_BUCKET}")

# Initialize S3 client only if credentials are available
s3 = None
if AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY and S3_BUCKET:
    s3 = boto3.client(
        "s3",
        region_name=AWS_REGION,
        aws_access_key_id=AWS_ACCESS_KEY_ID,
        aws_secret_access_key=AWS_SECRET_ACCESS_KEY,
    )

# Initialize FastAPI app
app = FastAPI()

# Allow frontend to access backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/message")
def get_message():
    return {"message": "This Sardor testing basic start of Fast API sending simple data to front end"}

@app.post("/transcribe")
async def transcribe(file: UploadFile = File(...)):
    session_id = str(uuid.uuid4())
    audio_filename = f"{session_id}.webm"
    text_filename = f"{session_id}.txt"

    try:
        # Save audio temporarily
        with open(audio_filename, "wb") as f:
            f.write(await file.read())

        # Transcribe using OpenAI Whisper
        with open(audio_filename, "rb") as audio_file:
            transcription = client.audio.transcriptions.create(
                model="whisper-1",
                file=audio_file
            )
            text = transcription.text

        # Save transcription to text file
        with open(text_filename, "w", encoding="utf-8") as txt_file:
            txt_file.write(text)

        # Upload both files to S3 if configured
        audio_url = None
        text_url = None
        
        if s3 and S3_BUCKET:
            try:
                # Upload both files to S3
                s3.upload_file(audio_filename, S3_BUCKET, f"recordingsChrono/{audio_filename}")
                s3.upload_file(text_filename, S3_BUCKET, f"recordingsChrono/{text_filename}")

                # Build public S3 URLs (if bucket is public)
                audio_url = f"https://{S3_BUCKET}.s3.{AWS_REGION}.amazonaws.com/recordingsChrono/{audio_filename}"
                text_url = f"https://{S3_BUCKET}.s3.{AWS_REGION}.amazonaws.com/recordingsChrono/{text_filename}"
                
                print(f"Successfully uploaded files to S3: {audio_filename}, {text_filename}")
                
            except Exception as s3_error:
                print(f"S3 upload error: {str(s3_error)}")
                # Don't fail the whole request if S3 upload fails
                pass

        # Prepare response
        response_data = {"transcription": text}
        if audio_url and text_url:
            response_data.update({
                "audio_s3_url": audio_url,
                "text_s3_url": text_url
            })

        return JSONResponse(content=response_data)

    except Exception as e:
        print(f"Transcription error: {str(e)}")
        return JSONResponse(
            status_code=500,
            content={"error": f"Transcription failed: {str(e)}"}
        )

    finally:
        # Clean up local files
        for f in [audio_filename, text_filename]:
            if os.path.exists(f):
                try:
                    os.remove(f)
                except Exception as cleanup_err:
                    print(f"Error removing file {f}: {cleanup_err}")

@app.get("/transcriptions")
async def list_transcriptions():
    """List all saved transcriptions from S3"""
    try:
        if not s3 or not S3_BUCKET:
            return JSONResponse(
                status_code=503,
                content={"error": "S3 not configured"}
            )
        
        response = s3.list_objects_v2(Bucket=S3_BUCKET, Prefix="recordingsChrono/")
        transcriptions = []
        
        if "Contents" in response:
            for obj in response["Contents"]:
                key = obj["Key"]
                # Only process text files (.txt)
                if key.endswith(".txt"):
                    try:
                        # Get transcription text from S3 object
                        s3_object = s3.get_object(Bucket=S3_BUCKET, Key=key)
                        text = s3_object["Body"].read().decode("utf-8")
                        
                        # Extract filename without extension for display
                        filename = key.split("/")[-1].replace(".txt", "")
                        
                        transcriptions.append({
                            "key": key,
                            "filename": filename,
                            "text": text,
                            "timestamp": obj["LastModified"].isoformat(),
                            "size": obj["Size"]
                        })
                    except Exception as file_error:
                        print(f"Error reading file {key}: {file_error}")
                        continue
        
        # Sort by timestamp (newest first)
        transcriptions.sort(key=lambda x: x["timestamp"], reverse=True)
        
        return JSONResponse(content={"transcriptions": transcriptions})
        
    except Exception as e:
        print(f"Error listing transcriptions: {str(e)}")
        return JSONResponse(
            status_code=500, 
            content={"error": f"Failed to list transcriptions: {str(e)}"}
        )

@app.delete("/transcriptions/{filename}")
async def delete_transcription(filename: str):
    """Delete a transcription and its associated audio file from S3"""
    try:
        if not s3 or not S3_BUCKET:
            return JSONResponse(
                status_code=503,
                content={"error": "S3 not configured"}
            )
        
        text_key = f"recordingsChrono/{filename}.txt"
        audio_key = f"recordingsChrono/{filename}.webm"
        
        try:
            s3.delete_object(Bucket=S3_BUCKET, Key=text_key)
            print(f"Deleted text file: {text_key}")
        except Exception as e:
            print(f"Error deleting text file {text_key}: {e}")
        
        try:
            s3.delete_object(Bucket=S3_BUCKET, Key=audio_key)
            print(f"Deleted audio file: {audio_key}")
        except Exception as e:
            print(f"Error deleting audio file {audio_key}: {e}")
        
        return JSONResponse(content={"message": f"Deleted transcription {filename}"})
        
    except Exception as e:
        print(f"Error deleting transcription: {str(e)}")
        return JSONResponse(
            status_code=500,
            content={"error": f"Failed to delete transcription: {str(e)}"}
        )
