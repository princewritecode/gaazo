import React from 'react';

const Footer = () =>
{
    return (
        <footer
            data-theme="silk"
            className="footer sm:footer-horizontal footer-center bg-base-300 text-base-content p-4 fixed bottom-0 left-0 w-full z-50"
        >
            <aside>
                <p>Copyright © {new Date().getFullYear()} - All right reserved by Gaazo</p>
            </aside>
        </footer>
    );
};

export default Footer;