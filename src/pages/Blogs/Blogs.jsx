import React from "react";

const Blogs = () => {
  const faqs = [
    {
      question: "How can I book a doctor?",
      answer:
        "Open the doctor's profile and click 'Book Now'. If the doctor is available today, your booking will be confirmed instantly.",
    },
    {
      question: "Can I book the same doctor multiple times?",
      answer:
        "No, once a doctor is booked, you cannot book them again on the same day. The button will show 'Already Booked'.",
    },
    {
      question: "How do I check my bookings?",
      answer:
        "You can view all your booked doctors in the 'My Bookings' page. It lists all your confirmed appointments.",
    },
    {
      question: "What if the doctor is not available today?",
      answer:
        "If the doctor is not available today, the booking button will be disabled and you’ll see 'Not Available Today'.",
    },
    {
      question: "Is there any booking fee?",
      answer:
        "You only need to pay the consultation fee mentioned on the doctor’s profile. There are no hidden charges.",
    },
  ];

  return (
    <div className="join join-vertical w-full max-w-3xl mx-auto my-12 mx-auto">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="collapse collapse-arrow join-item border-base-300 border"
        >
          <input
            type="radio"
            name="faq-accordion"
            defaultChecked={index === 0} // First one open by default
          />
          <div className="collapse-title text-xl font-medium">
            {faq.question}
          </div>
          <div className="collapse-content">
            <p>{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Blogs;
