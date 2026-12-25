import NavbarWhite from "@/components/navbarWhite/navbarWhite";
import Footer from "@/components/footer/footer";

export default function HomeLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <NavbarWhite />
            {children}
            <Footer />
        </>
    );
}