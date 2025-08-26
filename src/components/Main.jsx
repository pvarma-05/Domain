export default function Main() {
  return (
    <div className="bg-black min-h-screen w-full flex flex-col">
      <div className="max-w-4xl w-full mx-auto px-4 sm:px-8 md:px-16 py-16 flex flex-col">
        <h1 className="text-5xl my-4 font-semibold text-center md:text-left">
          Philkhana Sidharth
        </h1>
        <p className="text-neutral-400 text-center md:text-left">
          I build infra-heavy systems from scratch — databases, languages, and
          distributed apps.
        </p>
        <div className="h-[1px] bg-neutral-800 w-full my-6"></div>

        <div className="my-8 flex flex-col">
          <h2 className="text-xl mb-4 font-medium text-neutral-400">
            Projects
          </h2>
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://prithvi.psidharth.dev"
                className="font-semibold decoration-neutral-500 underline underline-offset-4"
              >
                Prithvi
              </a>
              <p className="text-neutral-400">
                A key-value database with TTL, LRU cache & WAL, built in
                <span className="font-medium text-red-500"> Java</span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://ganges.psidharth.dev"
                className="font-semibold underline-offset-4 decoration-neutral-500 underline"
              >
                Ganges
              </a>
              <p className="text-neutral-400">
                My own programming language built in
                <span className="font-medium text-blue-400"> GoLang</span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://github.com/psidh/Rooster"
                className="font-semibold underline-offset-4 decoration-neutral-500 underline"
              >
                Rooster
              </a>
              <p className="text-neutral-400">
                S3 Deployment Pipeline for React apps in
                <span className="font-medium text-yellow-400"> Node.js</span>
              </p>
            </div>
          </div>
        </div>

        {/* Blog */}
        <div className="my-8 flex flex-col">
          <h2 className="text-xl mb-4 font-medium text-neutral-400">Blogs</h2>
          <div className="flex flex-col gap-3">
            <div>
              <div className="flex items-center gap-2">
                <a
                  href="https://medium.com/@philkhanasidharth14/mastering-java-oop-from-scratch-part-1-99a2c20f413b"
                  className="font-semibold underline underline-offset-4 decoration-neutral-500"
                >
                  Mastering OOPS
                </a>
                <p className="text-sm text-neutral-900">•</p>
                <p className="text-neutral-400 text-sm">July 2025</p>
              </div>
              <p className="text-neutral-500 text-sm mt-1">
                This blog series is your no-fluff guide to{" "}
                <span className="text-amber-600">
                  Object-Oriented Programming
                </span>{" "}
                in Java.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <a
                  href="https://blog.psidharth.dev/ganges"
                  className="font-semibold underline underline-offset-4 decoration-neutral-500"
                >
                  Inside the Machine
                </a>
                <p className="text-sm text-neutral-900">•</p>
                <p className="text-neutral-400 text-sm">May 2025</p>
              </div>
              <p className="text-neutral-500 text-sm mt-1">
                Let&apos;s dive into the hidden world inside{" "}
                <span className="text-green-500">operating systems</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Work */}
        <div className="my-8 flex flex-col">
          <h2 className="text-xl mb-4 font-medium text-neutral-400">Work</h2>
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold">Full Stack Intern</span>
              <p className="text-sm text-neutral-900">•</p>
              <p className="underline underline-offset-4 decoration-neutral-500 text-neutral-500">
                Pool Money
              </p>
              <p className="text-sm text-neutral-900">•</p>
              <p className="text-neutral-400">Jan - May 2025</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold">Full Stack Developer</span>
              <p className="text-sm text-neutral-900">•</p>
              <p className="underline underline-offset-4 decoration-neutral-500 text-neutral-500">
                GSSOC
              </p>
              <p className="text-sm text-neutral-900">•</p>
              <p className="text-neutral-400">May - June 2024</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold">React Cloud Intern</span>
              <p className="text-sm text-neutral-900">•</p>
              <p className="underline underline-offset-4 decoration-neutral-500 text-neutral-500">
                Spotmies
              </p>
              <p className="text-sm text-neutral-900">•</p>
              <p className="text-neutral-400">June - July 2024</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="font-medium mt-auto flex gap-6 text-blue-300 text-sm justify-center md:justify-start">
          <a href="https://github.com/psidh" className="hover:text-white">
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/p-sidharth"
            className="hover:text-white"
          >
            LinkedIn
          </a>
          <a href="https://x.com/p_s1dharth" className="hover:text-white">
            X
          </a>
        </div>
      </div>
    </div>
  );
}
