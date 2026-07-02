import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

export interface ReportData {
  activities: any[]
  clientEntries: any[]
  projectEntries: any[]
  taskEntries: any[]
  sessions: any[]
}

const HEADER_FILL: [number, number, number] = [59, 130, 246]

// autoTable stores the y of the last drawn table here, but it isn't in the types
function tableEndY(doc: jsPDF): number {
  return (doc as any).lastAutoTable.finalY
}

// start a new page once we get close to the bottom margin
function ensureSpace(doc: jsPDF, y: number): number {
  if (y > 250) {
    doc.addPage()
    return 20
  }
  return y
}

function drawSection(doc: jsPDF, title: string, head: string[], body: string[][], y: number): number {
  y = ensureSpace(doc, y)

  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.text(title, 14, y)
  y += 7

  autoTable(doc, {
    startY: y,
    head: [head],
    body,
    theme: 'striped',
    headStyles: { fillColor: HEADER_FILL },
    styles: { fontSize: 9 },
    margin: { left: 14, right: 14 },
  })

  return tableEndY(doc) + 10
}

function drawHeader(doc: jsPDF): number {
  const pageWidth = doc.internal.pageSize.getWidth()
  let y = 20

  doc.setFontSize(20)
  doc.setFont('helvetica', 'bold')
  doc.text('Activity Report', pageWidth / 2, y, { align: 'center' })

  y += 10
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  doc.text(`Generated on: ${date}`, pageWidth / 2, y, { align: 'center' })

  return y + 15
}

function drawSummary(doc: jsPDF, data: ReportData, y: number): number {
  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.text('Summary', 14, y)
  y += 7

  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  const lines = [
    `Total Activities: ${data.activities.length}`,
    `Total Clients: ${data.clientEntries.length}`,
    `Total Projects: ${data.projectEntries.length}`,
    `Total Tasks: ${data.taskEntries.length}`,
    `Total Sessions: ${data.sessions.length}`,
  ]
  for (const line of lines) {
    doc.text(line, 14, y)
    y += 5
  }
  return y + 7
}

export function generateActivityReport(data: ReportData) {
  const doc = new jsPDF()
  let y = drawHeader(doc)
  y = drawSummary(doc, data, y)

  if (data.activities.length > 0) {
    const rows = data.activities.map(a => [
      a.name || 'N/A',
      a.project || 'N/A',
      a.startTime || 'N/A',
      a.endTime || 'N/A',
      a.duration ? `${a.duration} hrs` : 'N/A',
    ])
    y = drawSection(doc, 'Activities', ['Activity', 'Project', 'Start Time', 'End Time', 'Duration'], rows, y)
  }

  if (data.clientEntries.length > 0) {
    const rows = data.clientEntries.map(c => [
      c.clientName || 'N/A',
      c.maxHours ? `${c.maxHours} hrs` : 'N/A',
      c.hourlyRate ? `$${c.hourlyRate}` : 'N/A',
      c.team || 'N/A',
      c.status || 'N/A',
    ])
    y = drawSection(doc, 'Client Entries', ['Client Name', 'Max Hours', 'Hourly Rate', 'Team', 'Status'], rows, y)
  }

  if (data.projectEntries.length > 0) {
    const rows = data.projectEntries.map(p => [
      p.name || 'N/A',
      p.client || 'N/A',
      p.budgetHours ? `${p.budgetHours} hrs` : 'N/A',
      p.timeSpent ? `${p.timeSpent} hrs` : 'N/A',
      p.status || 'N/A',
    ])
    y = drawSection(doc, 'Project Entries', ['Project Name', 'Client', 'Budget', 'Time Spent', 'Status'], rows, y)
  }

  if (data.taskEntries.length > 0) {
    const rows = data.taskEntries.map(t => [
      t.taskName || 'N/A',
      t.project || 'N/A',
      t.budgetHours ? `${t.budgetHours} hrs` : 'N/A',
      t.team || 'N/A',
      t.status || 'N/A',
    ])
    y = drawSection(doc, 'Task Entries', ['Task Name', 'Project', 'Budget Hours', 'Team', 'Status'], rows, y)
  }

  if (data.sessions.length > 0) {
    const rows = data.sessions.map(s => [
      s.activity || 'N/A',
      s.startTime || 'N/A',
      s.endTime || 'N/A',
      s.duration ? `${s.duration} hrs` : 'N/A',
    ])
    drawSection(doc, 'Sessions', ['Activity', 'Start Time', 'End Time', 'Duration'], rows, y)
  }

  const fileName = `activity-report-${new Date().toISOString().split('T')[0]}.pdf`
  doc.save(fileName)
}
