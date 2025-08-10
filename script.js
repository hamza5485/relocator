// Set minimum date to day after return from Perth (Aug 24)
document.getElementById('leaseStart').min = '2025-08-24';

function formatDate(date) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-AU', options);
}

function addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

function generateTimeline() {
    const leaseStartInput = document.getElementById('leaseStart').value;
    if (!leaseStartInput) {
        alert('Please select a Perth lease start date');
        return;
    }
    
    const leaseStart = new Date(leaseStartInput + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Calculate key dates - FAMILY OPTIMIZED
    const sydneyLeaseEnd = addDays(leaseStart, 5); // Keep Sydney 5 days after Perth starts
    const noticeDate = addDays(sydneyLeaseEnd, -14); // 2 weeks notice before Sydney end
    const packingStart = addDays(sydneyLeaseEnd, -2); // Pack 2 days before leaving Sydney
    const packingEnd = addDays(sydneyLeaseEnd, -1); // Finish packing day before leaving (1 day total)
    const shippingDay = addDays(sydneyLeaseEnd, -1); // Ship day before leaving Sydney (same as packing end)
    const familyFlyToPerth = sydneyLeaseEnd; // Fly on last day of Sydney lease
    const shippingArrivalPerth = addDays(shippingDay, 11); // 11 days to Perth
    const deliveryToApartment = addDays(shippingArrivalPerth, 2); // 2 days local delivery
    const moveIn = deliveryToApartment;
    const unpackingEnd = addDays(moveIn, 2); // 2 days to unpack
    
    // Calculate hotel stay - much shorter!
    const hotelCheckIn = familyFlyToPerth;
    const hotelCheckOut = deliveryToApartment;
    const hotelNights = Math.ceil((hotelCheckOut - hotelCheckIn) / (1000 * 60 * 60 * 24));
    
    // Create timeline events
    const events = [];
    
    // Add today marker
    events.push({
        date: today,
        title: '📍 Today',
        description: 'Current date - Start planning your move',
        class: 'info'
    });
    
    // Add notice date
    if (noticeDate >= today) {
        events.push({
            date: noticeDate,
            title: '📝 Give Notice to Sydney Landlord',
            description: `Submit 2-week notice (Sydney lease ends ${formatDate(sydneyLeaseEnd)})`,
            class: 'warning'
        });
    }
    
    events.push({
        date: leaseStart,
        title: '🔑 Perth Lease Starts',
        description: 'Your new Perth accommodation lease begins (you remain in Sydney)',
        class: 'success'
    });
    
    events.push({
        date: packingStart,
        title: '📦 Start Packing',
        description: 'Professional movers begin packing (typically 1 day, max 2 days)',
        class: 'info'
    });
    
    events.push({
        date: packingEnd,
        title: '📦 Packing Complete & Ship',
        description: 'Packing finished and belongings collected for shipping (most moves complete in 1 day)',
        class: 'info'
    });
    
    events.push({
        date: sydneyLeaseEnd,
        title: '🏠 Leave Sydney & ✈️ Fly to Perth',
        description: 'Sydney lease ends - Travel to Perth and check into hotel',
        class: 'warning'
    });
    
    events.push({
        date: shippingArrivalPerth,
        title: '📦 Belongings Arrive in Perth',
        description: 'Shipment reaches Perth facility (using 11 days for planning; typical range 10-12 days)',
        class: 'info'
    });
    
    events.push({
        date: deliveryToApartment,
        title: '🚚 Delivery to Apartment',
        description: `Items delivered to your apartment - Hotel checkout day! (timing depends on actual shipping: 10-12 days)`,
        class: 'success'
    });
    
    events.push({
        date: moveIn,
        title: '🏡 Move Into New Home',
        description: 'Move into your Perth accommodation and begin unpacking',
        class: 'success'
    });
    
    events.push({
        date: unpackingEnd,
        title: '✅ Fully Settled',
        description: 'Unpacking complete - your new home is ready!',
        class: 'success'
    });
    
    // Sort events by date
    events.sort((a, b) => a.date - b.date);
    
    // Display timeline
    const timelineDiv = document.getElementById('timeline');
    timelineDiv.innerHTML = '';
    
    events.forEach(event => {
        const eventDiv = document.createElement('div');
        eventDiv.className = `event ${event.class}`;
        eventDiv.innerHTML = `
            <div class="event-date">${formatDate(event.date)}</div>
            <div class="event-title">${event.title}</div>
            <div class="event-description">${event.description}</div>
        `;
        timelineDiv.appendChild(eventDiv);
    });
    
    // Display summary
    const summaryDiv = document.getElementById('summaryContent');
    const overlapDays = Math.ceil((sydneyLeaseEnd - leaseStart) / (1000 * 60 * 60 * 24));
    
    summaryDiv.innerHTML = `
        <div class="summary-item"><strong>🏨 Hotel Stay:</strong> ${hotelNights} nights (${formatDate(hotelCheckIn)} to ${formatDate(hotelCheckOut)})</div>
        <div class="summary-item"><strong>🏠 Lease Overlap:</strong> ${overlapDays} days (Perth starts ${formatDate(leaseStart)}, Sydney ends ${formatDate(sydneyLeaseEnd)})</div>
        <div class="summary-item"><strong>📦 Transit Time:</strong> 11 days shipping + 2 days local delivery</div>
        <div class="summary-item"><strong>✅ Fully Settled:</strong> ${formatDate(unpackingEnd)}</div>
        <div class="summary-item" style="margin-top: 15px; padding-top: 15px; border-top: 2px solid rgba(255,255,255,0.3);"><strong>📌 Note:</strong> Shipping typically takes 10-12 days (we use 11 for planning). Packing usually completes in 1 day. Adjust bookings accordingly based on actual timing.</div>
    `;
    
    // Show results
    document.getElementById('results').classList.remove('hidden');
}

// Set a default date (2 weeks from today) for demonstration
const defaultDate = new Date('2025-09-01');
document.getElementById('leaseStart').value = defaultDate.toISOString().split('T')[0];