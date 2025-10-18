package com.parking.service.impl;

import com.parking.dto.CheckOutRequest;
import com.parking.dto.CheckInRequest;
import com.parking.model.Ticket;
import com.parking.model.Transaction;
import com.parking.repository.TicketRepository;
import com.parking.repository.TransactionRepository;
import com.parking.service.TicketService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.transaction.Transactional;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;
import org.springframework.dao.DataIntegrityViolationException;

@Service
public class TicketServiceImpl implements TicketService {
    private final TicketRepository ticketRepository;
    private final TransactionRepository transactionRepository;
    private final long RATE_PER_HOUR = 3000L;

    @Autowired
    public TicketServiceImpl(TicketRepository ticketRepository, TransactionRepository transactionRepository) {
        this.ticketRepository = ticketRepository;
        this.transactionRepository = transactionRepository;
    }

    @Override
    @Transactional
    public Ticket checkIn(CheckInRequest req) throws IllegalStateException {
        String plate = req.getPlate().trim().toUpperCase();
        Optional<Ticket> existing = ticketRepository.findFirstByPlateAndFinishedFalse(plate);
        if (existing.isPresent()) {
            throw new IllegalStateException("Vehicle with same plate already checked in");
        }
        Ticket t = new Ticket();
        t.setPlate(plate);
        t.setCheckinTime(LocalDateTime.now());
        t.setFinished(false);
        t.setTicketNumber(UUID.randomUUID().toString());
        t.setOwnerName(req.getOwnerName());
        t.setPhone(req.getPhone());
        t.setVehicleType(req.getVehicleType());
        t.setSlot(req.getSlot());
        t.setRemarks(req.getRemarks());
        try {
            return ticketRepository.save(t);
        } catch (DataIntegrityViolationException ex) {
            // in case unique index violated concurrently
            throw new IllegalStateException("Cannot create ticket — possible duplicate or DB constraint", ex);
        }
    }

    @Override
    public Optional<Ticket> previewCheckOut(String plate) {
        Optional<Ticket> existing = ticketRepository.findFirstByPlateAndFinishedFalse(plate);
        existing.ifPresent(ticket -> {
            // calculate price
            if (ticket.getCheckoutTime() == null) {
                LocalDateTime now = LocalDateTime.now();
                long hours = calculateDurationHours(ticket.getCheckinTime(), now);
                ticket.setCheckoutTime(now);
                ticket.setPrice(hours * RATE_PER_HOUR);
            }
        });
        return existing;
    }

    @Override
    @Transactional
    public Ticket completeCheckOut(CheckOutRequest req) throws IllegalStateException {
        String plate = req.getPlate().trim().toUpperCase();
        Optional<Ticket> existing = ticketRepository.findFirstByPlateAndFinishedFalse(plate);
        if (existing.isEmpty()) {
            throw new IllegalStateException("No active ticket for plate");
        }
        Ticket ticket = existing.get();
        LocalDateTime now = LocalDateTime.now();
        long hours = calculateDurationHours(ticket.getCheckinTime(), now);
        ticket.setCheckoutTime(now);
        long price = hours * RATE_PER_HOUR;
        ticket.setPrice(price);
        // payment handling
        if (req.getAmountPaid() != null) {
            long paid = req.getAmountPaid();
            if (paid < price) throw new IllegalStateException("Amount paid less than price");
            ticket.setAmountPaid(paid);
            ticket.setChangeAmount(paid - price);
        }
        ticket.setCashierName(req.getCashierName());
        ticket.setPaymentMethod(req.getPaymentMethod());
        ticket.setFinished(true);
        Ticket saved = ticketRepository.save(ticket);

        // create transaction record
        Transaction trx = new Transaction();
        trx.setTicketId(saved.getId());
        trx.setTicketNumber(saved.getTicketNumber());
        trx.setPlate(saved.getPlate());
        trx.setCheckinTime(saved.getCheckinTime());
        trx.setCheckoutTime(saved.getCheckoutTime());
        trx.setPrice(saved.getPrice());
        trx.setAmountPaid(saved.getAmountPaid());
        trx.setChangeAmount(saved.getChangeAmount());
        trx.setOwnerName(saved.getOwnerName());
        trx.setPhone(saved.getPhone());
        trx.setVehicleType(saved.getVehicleType());
        trx.setSlot(saved.getSlot());
        trx.setRemarks(saved.getRemarks());
        trx.setCashierName(saved.getCashierName());
        trx.setPaymentMethod(saved.getPaymentMethod());
        trx.setCreatedAt(LocalDateTime.now());
        transactionRepository.save(trx);

        return saved;
    }

    private long calculateDurationHours(LocalDateTime start, LocalDateTime end) {
        Duration d = Duration.between(start, end);
        long seconds = d.getSeconds();
        // round up to next whole hour if any minutes/seconds present
        long hours = seconds / 3600;
        if (seconds % 3600 != 0) hours += 1;
        if (hours == 0) hours = 1; // minimum charge 1 hour
        return hours;
    }
}
