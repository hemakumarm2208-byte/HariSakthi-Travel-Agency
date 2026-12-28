import { MessageCircle, Phone } from 'lucide-react'

function FloatingContact() {
  const whatsappNumber = '918072060178'
  const callNumber = '+919566686667'

  const message = encodeURIComponent(
    'Hi, I need details about your travel packages.'
  )

  return (
    <div className="fixed bottom-5 left-4 z-[998] flex flex-col gap-3">

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl animate-[float_3s_ease-in-out_infinite]"
      >
        <MessageCircle size={22} />
      </a>

      {/* Call */}
      <a
        href={`tel:${callNumber}`}
        aria-label="Call us"
        title="Call us"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl animate-[float_3s_ease-in-out_infinite] [animation-delay:0.5s]"
      >
        <Phone size={21} />
      </a>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }
      `}</style>

    </div>
  )
}

export default FloatingContact