const Footer = () => {
  return (
    <div className="text-center mt-16 p-8 border-t border-white/10">
        <p className="text-gray-400">
        © {new Date().getFullYear()} Mahlet Belay. All rights reserved.
        </p>
        <p className="text-gray-500 text-sm mt-2">
        Built with React, TypeScript, and Tailwind CSS
        </p>
    </div>
  )
}

export default Footer