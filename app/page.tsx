import Image from 'next/image'

export default function MaintenancePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 px-4">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-4">
          <div className="flex justify-center mb-8">
            <div className="flex gap-3 items-center">
              <Image
                src="/US_Flag.svg"
                alt="US Flag"
                width={80}
                height={80}
                className="w-16 h-16 md:w-20 md:h-20"
              />
              <Image
                src="/Logo.png"
                alt="Lincoln Corners Pakistan Logo"
                width={80}
                height={80}
                className="w-16 h-16 md:w-20 md:h-20"
                priority
              />
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            We&apos;ll be back soon!
          </h1>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Our website is currently undergoing scheduled maintenance to improve your experience.
            We apologize for any inconvenience.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-4">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Stay connected with us
          </p>
          <div className="flex items-center justify-center gap-6">
            <a
              href="https://www.facebook.com/LincolnCornersPakistan/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform transform hover:scale-110 hover:opacity-80"
              aria-label="Facebook"
            >
              <Image
                src="/f.svg"
                alt="Facebook"
                width={32}
                height={32}
                className="w-8 h-8"
              />
            </a>
            <a
              href="https://www.instagram.com/lincolncornerspakistan/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform transform hover:scale-110 hover:opacity-80"
              aria-label="Instagram"
            >
              <Image
                src="/instagram.svg"
                alt="Instagram"
                width={32}
                height={32}
                className="w-8 h-8"
              />
            </a>
          </div>
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          Thank you for your patience!
        </p>
      </div>
    </div>
  )
}
