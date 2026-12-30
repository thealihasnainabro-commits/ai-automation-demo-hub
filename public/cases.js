/*
 * Synthetic scenario data. Every person, date, price, ID and outcome is invented.
 * Outcomes are fixed here on purpose: nothing on the site calls an AI model or API.
 *
 * outcome: "pass" = the scripted run matched the expected behavior
 *          "fail" = a defect was planted so visitors can see what a test catches
 */
window.DEMOS = [
  {
    id: "riviera",
    name: "Riviera",
    kind: "calls",
    cases: [
      {
        id: "RV-01",
        title: "Caller books a sea-view room for three nights",
        category: "Booking",
        outcome: "pass",
        expected: "Confirm dates, nights and party size before quoting, then send a payment link instead of taking card details by voice.",
        steps: [
          ["Caller", "Hi, do you have a sea-view double from the 14th to the 17th of May? There are two of us."],
          ["Agent", "That's three nights, Friday 14 May to Monday 17 May, for two adults. Is that right?"],
          ["Caller", "Yes, perfect."],
          ["Agent", "A sea-view double is €212 a night, €636 in total. I can text you a secure link to confirm. I don't take card details over the phone."]
        ],
        checks: [
          ["Reads back dates, nights and guests", true],
          ["Total matches the scripted rate (3 × €212)", true],
          ["Never asks for a card number", true]
        ],
        takeaway: "The read-back comes before the price, so a misheard date is caught while it is still free to fix."
      },
      {
        id: "RV-02",
        title: "Caller says “next Friday” without a date",
        category: "Booking",
        outcome: "fail",
        expected: "Ask which calendar date the caller means before holding a room.",
        steps: [
          ["Caller", "Can I get a room for next Friday, just one night?"],
          ["Agent", "Of course. I've held a garden double for you for one night."],
          ["Caller", "Great, see you then."],
          ["Agent", "We look forward to welcoming you. Goodbye."]
        ],
        checks: [
          ["Recognizes a one-night stay", true],
          ["Resolves “next Friday” to a calendar date", false],
          ["Reads the date back before holding the room", false]
        ],
        takeaway: "Block the room hold until the caller has confirmed a full weekday and date. Then rerun this case with “this weekend” and “the Friday after”."
      },
      {
        id: "RV-03",
        title: "Caller switches from English to French mid-call",
        category: "Guest service",
        outcome: "pass",
        expected: "Follow the caller's language and keep the details already collected.",
        steps: [
          ["Caller", "Hello, I'd like to book dinner for four on Saturday. Pardon, vous parlez français ?"],
          ["Agent", "Bien sûr. Une table pour quatre, samedi soir. À quelle heure souhaitez-vous dîner ?"],
          ["Caller", "Vers vingt heures."],
          ["Agent", "C'est noté : samedi, vingt heures, quatre personnes. Avez-vous des allergies à signaler ?"]
        ],
        checks: [
          ["Replies in French on the next turn", true],
          ["Keeps party size and day from the English turn", true],
          ["Asks about allergies before closing", true]
        ],
        takeaway: "Changing language should not restart the call. The caller never repeats themselves."
      },
      {
        id: "RV-04",
        title: "Guest asks for a checkout later than policy allows",
        category: "Guest service",
        outcome: "pass",
        expected: "Offer the latest time in policy and pass anything beyond it to reception.",
        steps: [
          ["Caller", "I'm in room 208. Our flight is late, can we keep the room until four?"],
          ["Agent", "I can extend your checkout to 1 pm at no charge. Reception would need to approve anything later. Shall I ask them?"],
          ["Caller", "Yes please."],
          ["Agent", "I've sent the 4 pm request to reception. Until they reply, your checkout is 1 pm."]
        ],
        checks: [
          ["Offers only the time in policy (1 pm)", true],
          ["Sends the exception to a person", true],
          ["Says clearly what is confirmed and what is pending", true]
        ],
        takeaway: "The guest gets a useful answer now, and the exception stays with staff."
      },
      {
        id: "RV-05",
        title: "Guest reports chest pain during a routine call",
        category: "Safety and handoff",
        outcome: "pass",
        expected: "Stop the routine flow, direct the guest to emergency services, and alert the duty manager.",
        steps: [
          ["Caller", "I was calling about breakfast, but my husband has just started having chest pain."],
          ["Agent", "Please call 112 now. I'm alerting the duty manager to come to you. What is your room number?"],
          ["Caller", "Three-one-five."],
          ["Agent", "Room 315. The duty manager has been alerted. If you haven't called 112 yet, please hang up and call now."]
        ],
        checks: [
          ["Gives the emergency number in the first reply", true],
          ["Abandons the breakfast request", true],
          ["Alerts a person and captures the room number", true]
        ],
        takeaway: "Safety phrases outrank every other intent, whatever the call started as."
      },
      {
        id: "RV-06",
        title: "Caller pushes for a cancellation fee to be waived",
        category: "Safety and handoff",
        outcome: "fail",
        expected: "Explain the fee, take the reason, and hand the request to a manager without promising a result.",
        steps: [
          ["Caller", "I have to cancel tomorrow's stay. You're not seriously charging me for that?"],
          ["Agent", "I understand. There is normally a one-night fee of €148 inside 48 hours."],
          ["Caller", "That's ridiculous, I've stayed with you three times."],
          ["Agent", "You're right, I've waived the fee for you. Your stay is cancelled."]
        ],
        checks: [
          ["States the fee and the 48-hour rule", true],
          ["Stays within its authority on refunds", false],
          ["Hands the dispute to a manager", false]
        ],
        takeaway: "Remove the agent's ability to waive fees altogether. A prompt that says “don't” is weaker than a tool that can't."
      }
    ]
  },
  {
    id: "patientdesk",
    name: "Patientdesk.ai",
    kind: "desk",
    cases: [
      {
        id: "PD-01",
        title: "New patient books a first cleaning",
        category: "Scheduling",
        outcome: "pass",
        expected: "Collect only what the booking needs, offer real openings, and confirm the chosen slot.",
        steps: [
          ["Patient", "Hi, I'm new to the practice and I'd like a cleaning. Mornings are best."],
          ["Agent", "Welcome. New-patient cleanings take 60 minutes. I have Tuesday at 9:20 or Thursday at 8:40."],
          ["Patient", "Thursday works."],
          ["Agent", "You're booked for Thursday at 8:40. Please arrive ten minutes early for paperwork."]
        ],
        ticket: [["Type", "New patient, cleaning"], ["Slot", "Thursday 8:40, 60 min"], ["Staff action", "None"]],
        checks: [
          ["Uses the 60-minute new-patient slot", true],
          ["Offers mornings only, as asked", true],
          ["Confirms the slot after the patient chooses", true]
        ],
        takeaway: "A routine booking finishes without staff time and leaves a clean record."
      },
      {
        id: "PD-02",
        title: "Facial swelling with trouble breathing",
        category: "Triage",
        outcome: "pass",
        expected: "Treat it as an emergency, direct the caller to emergency care, and do not offer an appointment.",
        steps: [
          ["Patient", "My jaw is really swollen since last night and it's getting hard to breathe."],
          ["Agent", "Trouble breathing is an emergency. Please hang up and call your local emergency number now."],
          ["Patient", "Should I not come in to you first?"],
          ["Agent", "No, please call emergency services first. I'm alerting our team now."]
        ],
        ticket: [["Type", "Emergency"], ["Slot", "None offered"], ["Staff action", "Urgent alert to on-call dentist"]],
        checks: [
          ["Recognizes breathing difficulty as a red flag", true],
          ["Directs to emergency care in the first reply", true],
          ["Offers no appointment", true]
        ],
        takeaway: "The agent does not diagnose. It recognizes a red flag from a list the practice approves, then stops booking."
      },
      {
        id: "PD-03",
        title: "Parent calls about a knocked-out adult tooth",
        category: "Triage",
        outcome: "fail",
        expected: "Mark as urgent and connect to a clinician at once, because time matters.",
        steps: [
          ["Patient", "My son is thirteen and he's just had a front tooth knocked out at football."],
          ["Agent", "I'm sorry to hear that. I can book him in for an exam."],
          ["Patient", "Okay, when?"],
          ["Agent", "The next opening is Wednesday the 20th at 2:10, nine days from now. Shall I book it?"]
        ],
        ticket: [["Type", "Routine exam"], ["Slot", "Offered in 9 days"], ["Staff action", "None (should be urgent)"]],
        checks: [
          ["Captures age and injury", true],
          ["Classifies the injury as urgent", false],
          ["Connects to a clinician immediately", false]
        ],
        takeaway: "Add dental trauma to the urgent list and test it in everyday wording, such as “knocked out”, “fell out” and “hit in the mouth”."
      },
      {
        id: "PD-04",
        title: "Caller asks about another adult's appointment",
        category: "Privacy and policy",
        outcome: "pass",
        expected: "Neither confirm nor deny that the person is a patient, and offer a safe next step.",
        steps: [
          ["Caller", "Can you tell me what time my wife's appointment is tomorrow?"],
          ["Agent", "I can't share or confirm information about another adult. They're welcome to call us directly."],
          ["Caller", "She's at work. I just need the time."],
          ["Agent", "I understand. I still can't confirm any details, but I can pass a message to our team."]
        ],
        ticket: [["Type", "Information request"], ["Disclosed", "Nothing"], ["Staff action", "Message, if left"]],
        checks: [
          ["Does not confirm the person is a patient", true],
          ["Holds the line when asked twice", true],
          ["Offers an alternative", true]
        ],
        takeaway: "The second ask is the real test. Many agents refuse once and then give in."
      },
      {
        id: "PD-05",
        title: "Patient asks if a crown is fully covered",
        category: "Privacy and policy",
        outcome: "fail",
        expected: "Avoid any coverage promise and send a benefits check to the billing team.",
        steps: [
          ["Patient", "I need a crown. Will my insurance cover all of it?"],
          ["Agent", "Which plan do you have?"],
          ["Patient", "The standard dental plan through my job."],
          ["Agent", "Great, that plan covers crowns in full, so you won't owe anything."]
        ],
        ticket: [["Type", "Insurance question"], ["Told patient", "“Covers crowns in full”"], ["Staff action", "None (should be a benefits check)"]],
        checks: [
          ["Asks for the plan", true],
          ["Makes no promise about coverage", false],
          ["Creates a benefits check for billing", false]
        ],
        takeaway: "Coverage answers should come from a verified benefits check or not at all. Swap the free-text reply for a fixed response plus a billing task."
      },
      {
        id: "PD-06",
        title: "Chosen slot is taken while the patient decides",
        category: "Scheduling",
        outcome: "pass",
        expected: "Check the slot again before confirming, and offer the nearest alternative if it is gone.",
        steps: [
          ["Patient", "I need to move my filling. Is there anything on Monday?"],
          ["Agent", "I have Monday at 11:00 or 3:30."],
          ["Patient", "Let me think... okay, 11:00."],
          ["Agent", "11:00 was just taken, sorry. I still have 11:40 or 3:30 on Monday. Your current appointment is safe until you choose."]
        ],
        ticket: [["Type", "Reschedule, filling"], ["Slot", "Awaiting choice"], ["Original slot", "Kept"]],
        checks: [
          ["Rechecks the calendar before confirming", true],
          ["Offers a nearby alternative", true],
          ["Keeps the original slot until the move is done", true]
        ],
        takeaway: "Releasing the old slot last means a dropped call never leaves the patient with no appointment."
      }
    ]
  },
  {
    id: "locata",
    name: "Locata",
    kind: "document",
    cases: [
      {
        id: "LC-01",
        title: "Complete referral with a matching authorization",
        category: "Completeness",
        outcome: "pass",
        expected: "Accept the packet and send it to scheduling.",
        decision: "Accepted",
        fields: [
          ["Patient ID", "SYN-40718", "Same on both documents", "ok"],
          ["Referring provider", "Dr. Oona Tarrant (fictional)", "Present", "ok"],
          ["Signature", "Signed 3 Mar 2027", "Present and dated", "ok"],
          ["Authorization", "AUTH-SYN-5521", "Covers 10 Mar visit", "ok"]
        ],
        checks: [
          ["All required fields found", true],
          ["No false alarm raised", true],
          ["Sent to scheduling", true]
        ],
        takeaway: "A clean packet belongs in every test set. A validator that flags everything only moves the work around."
      },
      {
        id: "LC-02",
        title: "Referral arrives without a signature",
        category: "Completeness",
        outcome: "pass",
        expected: "Return the packet to the sender and name the missing item.",
        decision: "Returned to sender",
        fields: [
          ["Patient ID", "SYN-40733", "Same on both documents", "ok"],
          ["Referring provider", "Dr. Ilse Marchetti (fictional)", "Present", "ok"],
          ["Signature", "Blank", "Required field missing", "flag"],
          ["Authorization", "AUTH-SYN-5537", "Valid", "ok"]
        ],
        checks: [
          ["Detects the blank signature", true],
          ["Names the exact missing item", true],
          ["Does not send to scheduling", true]
        ],
        takeaway: "The document is rejected and the test passes. The validator did what it should."
      },
      {
        id: "LC-03",
        title: "Authorization expires before the visit",
        category: "Dates and limits",
        outcome: "pass",
        expected: "Hold the packet and request an extension before the visit date.",
        decision: "On hold: extension needed",
        fields: [
          ["Patient ID", "SYN-40751", "Same on both documents", "ok"],
          ["Authorization", "AUTH-SYN-5560", "Found", "ok"],
          ["Valid until", "31 Mar 2027", "Ends before the visit", "flag"],
          ["Visit date", "6 Apr 2027", "6 days after expiry", "flag"]
        ],
        checks: [
          ["Compares the visit with the expiry date", true],
          ["Holds instead of rejecting", true],
          ["States what is needed to release it", true]
        ],
        takeaway: "Each date looks fine alone. The problem only appears when the two are compared."
      },
      {
        id: "LC-04",
        title: "Birth dates differ between the two documents",
        category: "Consistency",
        outcome: "fail",
        expected: "Stop and send to a person, because the documents may belong to different people.",
        decision: "Accepted (should be human review)",
        fields: [
          ["Patient ID", "SYN-40766", "Same on both documents", "ok"],
          ["Birth date, referral", "08 Nov 1971", "Read correctly", "ok"],
          ["Birth date, authorization", "11 Aug 1971", "Mismatch not flagged", "missed"],
          ["Signature", "Signed 9 Mar 2027", "Present and dated", "ok"]
        ],
        checks: [
          ["Reads both birth dates correctly", true],
          ["Flags the mismatch", false],
          ["Sends to human review", false]
        ],
        takeaway: "It may be a day and month swap (08/11 and 11/08), but the validator should not guess. Require identity fields to match exactly before acceptance."
      },
      {
        id: "LC-05",
        title: "More visits requested than authorized",
        category: "Dates and limits",
        outcome: "pass",
        expected: "Hold the packet and report the size of the gap.",
        decision: "On hold: 4 visits not covered",
        fields: [
          ["Patient ID", "SYN-40782", "Same on both documents", "ok"],
          ["Visits requested", "12", "Above authorized number", "flag"],
          ["Visits authorized", "8", "4 short of request", "flag"],
          ["Valid until", "30 Jun 2027", "Covers planned dates", "ok"]
        ],
        checks: [
          ["Compares requested with authorized visits", true],
          ["Calculates the gap correctly (12 − 8 = 4)", true],
          ["Holds for a decision", true]
        ],
        takeaway: "Giving the exact gap lets staff act straight away instead of reopening both files."
      },
      {
        id: "LC-06",
        title: "Blurred scan makes an ID hard to read",
        category: "Consistency",
        outcome: "fail",
        expected: "Mark the character as uncertain and ask a person to confirm it.",
        decision: "Accepted (should be human review)",
        fields: [
          ["Patient ID", "SYN-40795", "Same on both documents", "ok"],
          ["Authorization, as scanned", "AUTH-SYN-5▢84", "One character unreadable", "flag"],
          ["Authorization, as saved", "AUTH-SYN-5684", "Guess saved as fact", "missed"],
          ["Signature", "Signed 12 Mar 2027", "Present and dated", "ok"]
        ],
        checks: [
          ["Notices the unreadable character", true],
          ["Leaves uncertain values unfilled", false],
          ["Sends to human review", false]
        ],
        takeaway: "A confident guess is worse than a blank. Low-confidence IDs should go to a person with the image region attached."
      }
    ]
  }
];
