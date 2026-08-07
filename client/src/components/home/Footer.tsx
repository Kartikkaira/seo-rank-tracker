/* eslint-disable @typescript-eslint/no-explicit-any */



export default function Footer() {
    return (
        <footer className="border-t border-border py-12 bg-card text-foreground">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-6 gap-12 mb-12">
                    <div className="col-span-2">
                        <div className="flex items-center gap-3 mb-4">
  <img
    src="/Trayk.png"
    alt="Trayk"
    className="h-16 w-16 object-contain"
  />
  <span className="text-2xl font-bold">Trayk</span>
</div>
                        <p className="text-sm text-muted-foreground mb-6 w-5/6">Boost your website's visibility with AI-powered SEO insights, keyword tracking, and real-time performance monitoring.</p>
                        
                    </div>

                </div>

                <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Trayk. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <span className="text-xs text-muted-foreground">Status: All Systems Operational</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
