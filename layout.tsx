import './style.css';
import type { Metadata } from 'next';
export const metadata:Metadata={title:"Rabby's Daily Report",description:'Offline garments QC inspection report'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
