package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.example.demo.model.Conversation;
import com.example.demo.model.Message;
import com.example.demo.model.User;
import com.example.demo.repository.ConversationRepository;
import com.example.demo.repository.MessageRepository;
import com.example.demo.repository.UserRepository;
import com.example.backend.TeamMember;
import com.example.backend.TeamMemberRepository;

import java.time.OffsetDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

@Service
public class MessagingService {

    @Autowired
    private ConversationRepository conversationRepository;

    @Autowired
    private MessageRepository messageRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TeamMemberRepository teamMemberRepository;

    public List<Conversation> getUserConversations(Long userId) {
        return conversationRepository.findByUserIdOrderByUpdatedAtDesc(userId);
    }

    public Conversation getConversation(Long conversationId, Long userId) {
        return conversationRepository.findByIdAndUserId(conversationId, userId).orElse(null);
    }

    public Conversation createConversation(Long userId, Long participantId) {
        Optional<Conversation> existing = conversationRepository.findByUserIdAndParticipantId(userId, participantId);
        if (existing.isPresent()) {
            return existing.get();
        }

        TeamMember participant = teamMemberRepository.findById(participantId).orElse(null);
        if (participant == null) {
            return null;
        }

        Conversation conv = new Conversation(userId, participantId, participant.getFirstName());
        conv.setParticipantAvatar(participant.getAvatar());
        return conversationRepository.save(conv);
    }

    public List<Message> getConversationMessages(Long conversationId) {
        return messageRepository.findByConversationIdOrderByTimestampAsc(conversationId);
    }

    @Transactional
    public Message sendMessage(Long conversationId, Long senderId, String content) {
        // scope to the sender, otherwise anyone can post into any thread
        Conversation conv = conversationRepository.findByIdAndUserId(conversationId, senderId).orElse(null);
        if (conv == null) {
            return null;
        }

        User sender = userRepository.findById(senderId).orElse(null);
        if (sender == null) {
            return null;
        }

        Message msg = new Message(conversationId, senderId, sender.getName(), content);
        msg = messageRepository.save(msg);

        conv.setLastMessage(content);
        conv.setLastMessageTime(OffsetDateTime.now());
        conv.setUpdatedAt(OffsetDateTime.now());

        if (!senderId.equals(conv.getUserId())) {
            conv.setUnreadCount(conv.getUnreadCount() + 1);
        }

        conversationRepository.save(conv);
        return msg;
    }

    @Transactional
    public void markConversationAsRead(Long conversationId, Long userId) {
        Conversation conv = conversationRepository.findByIdAndUserId(conversationId, userId).orElse(null);
        if (conv == null) return;

        messageRepository.markAllAsRead(conversationId, userId);
        conv.setUnreadCount(0);
        conversationRepository.save(conv);
    }

    public int getTotalUnreadCount(Long userId) {
        List<Conversation> convs = conversationRepository.findByUserIdOrderByUpdatedAtDesc(userId);
        return convs.stream().mapToInt(Conversation::getUnreadCount).sum();
    }

    public Map<String, Object> conversationToMap(Conversation conv, Long userId) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", conv.getId().toString());
        map.put("participantId", conv.getParticipantId().toString());
        map.put("name", conv.getParticipantName());
        map.put("avatar", conv.getParticipantAvatar());
        map.put("lastMessage", conv.getLastMessage() != null ? conv.getLastMessage() : "");
        map.put("lastMessageTime", formatTime(conv.getLastMessageTime()));
        map.put("unreadCount", conv.getUnreadCount());
        map.put("isOnline", false);

        List<Message> messages = getConversationMessages(conv.getId());
        List<Map<String, Object>> messageMaps = new ArrayList<>();
        for (Message msg : messages) {
            messageMaps.add(messageToMap(msg));
        }
        map.put("messages", messageMaps);

        return map;
    }

    public Map<String, Object> messageToMap(Message msg) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", msg.getId().toString());
        map.put("senderId", msg.getSenderId().toString());
        map.put("senderName", msg.getSenderName());
        map.put("senderAvatar", msg.getSenderAvatar());
        map.put("content", msg.getContent());
        map.put("timestamp", msg.getTimestamp().toString());
        map.put("isRead", msg.getIsRead());
        return map;
    }

    private String formatTime(OffsetDateTime time) {
        if (time == null) return "";
        OffsetDateTime now = OffsetDateTime.now();
        long minutes = java.time.Duration.between(time, now).toMinutes();

        if (minutes < 1) return "now";
        if (minutes < 60) return minutes + "m ago";
        if (minutes < 1440) return (minutes / 60) + "h ago";
        return time.format(DateTimeFormatter.ofPattern("MMM d"));
    }

    public boolean isOwnContact(Long teamMemberId, String ownerEmail) {
        return teamMemberRepository.existsByIdAndOwnerEmail(teamMemberId, ownerEmail);
    }

    public List<Map<String, Object>> availableContacts(String ownerEmail) {
        List<Map<String, Object>> result = new ArrayList<>();
        for (TeamMember m : teamMemberRepository.findByOwnerEmail(ownerEmail)) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", m.getId().toString());
            map.put("name", m.getFirstName());
            map.put("email", m.getEmail());
            map.put("avatar", m.getAvatar());
            map.put("role", m.getTeamOfWork() != null ? m.getTeamOfWork() : "Member");
            map.put("isOnline", "active".equals(m.getStatus()) || "online".equals(m.getStatus()));
            result.add(map);
        }
        return result;
    }

    public void deleteConversation(Long conversationId, Long userId) {
        Conversation conv = conversationRepository.findByIdAndUserId(conversationId, userId).orElse(null);
        if (conv != null) {
            conversationRepository.delete(conv);
        }
    }
}
