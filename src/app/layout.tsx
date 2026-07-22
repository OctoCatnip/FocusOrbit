import './globals.css';

export const metadata = {
    title: 'Focus Orbit',
    description: 'Claymorphic productivity dashboard'
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return(
        <html lang='en'>
            <body>{children}</body>
        </html>
    )
}