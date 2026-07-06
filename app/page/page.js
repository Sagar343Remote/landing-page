import Image from "next/image";

export default function BookmarkPage() {
    return (
        <main className="min-h-screen bg-white text-black">
            <header className="flex h-24 items-center justify-between px-6 md:px-20">
                <Image src={"/images/logo-bookmark.svg"} alt="Bookmark" width={148} height={25} />
                <nav className="hidden md:flex items-center gap-10 text-sm font-medium uppercase tracking-widest text-slate-700">
                    <a>Features</a>
                    <a>Pricing</a>
                    <a>Contact</a>
                    <button className="bg-red-500 px-8 py-3 text-white rounded-md shadow-md">Login</button>
                </nav>
            </header>
            <section className="bg-blue-200 grid min-h-[calc(100vh-96px)] items-center md:grid-cols-2">
                <div className="flex flex-col items-center px-6 md:px-20">
                    <div className="max-w-md text-center md:text-left">
                        <h1 className="text-4xl font-bold leading-tight text-slate-800 md:text-5xl">A Simple Bookmark Manager</h1>
                        <p className="mt-6 text-lg leading-8 text-slate-500">A clean and simple interface to organize your favourite websites. Open a new browser tab and see your sites load instantly.</p>
                    </div>
                    <div className="mt-8 flex gap-4">
                        <button>Get it on Chrome</button>
                        <button>Get it on Firefox</button>
                    </div>
                </div>
                <div className="relative flex min-h-[420px] items-center overflow-hidden md:min-h-[520px]">
                    <div className="absolute bg-blue-600 md:h-80 h-64 w-[80%]" />
                    <div className="">
                        <Image src={'/images/illustration-hero.svg'} alt="Bookmark illustration" fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-contain" />
                    </div>
                </div>
            </section>
        </main>
    );
}