import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="tr" data-scroll-behavior="smooth">
      <Head>
        <link rel="icon" href="/logos/dov-logo.png" />
        <link rel="apple-touch-icon" href="/logos/dov-logo.png" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />

        <meta charSet="utf-8" />
        <meta name="theme-color" content="#0B2545" />
        <meta name="author" content="DOV Endüstriyel Bakım Kimyasalları San. ve Tic. A.Ş." />
        <meta name="geo.region" content="TR-45" />
        <meta name="geo.placename" content="Manisa, Türkiye" />
        <meta name="geo.position" content="38.6191;27.4289" />
        <meta name="ICBM" content="38.6191, 27.4289" />

        <meta property="og:locale" content="tr_TR" />
        <meta property="og:site_name" content="DOV Endüstriyel" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
