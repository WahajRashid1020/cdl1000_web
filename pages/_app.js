import { ConfigProvider } from "antd";
import Head from "next/head";
import "antd/dist/antd.variable.min.css";
import "swiper/css";
import "animate.css/animate.min.css";
import "../styles/globals.css";
import Script from "next/script";
import { GlobalContextProvider } from "../context/GlobalContextProvider";
import reducer, { initState } from "../context/reducer";
import ChatLayout from "../components/ChatLayout";
ConfigProvider.config({
  theme: {
    primaryColor: "#fa4415",
  },
});
function MyApp({ Component, pageProps }) {
  return (
    <>
      <Script
        id="gtm"
        strategy="lazyOnload"
        src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}`}
      />

      <Script id="ga" strategy="lazyOnload">
        {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS}', {
        page_path: window.location.pathname,
        });
    `}
      </Script>
      {/* <Script
        id="media"
        src="https://fast.wistia.com/embed/medias/j5xpw4cj2j.jsonp"
        async
      ></Script>
      <Script
        id="assets"
        src="https://fast.wistia.com/assets/external/E-v1.js"
        async
      ></Script>
      <Script
        id="mmedia"
        src="https://fast.wistia.com/embed/medias/62wbajh8m8.jsonp"
        async
      ></Script> */}
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        <link rel="shortcut icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="name" content="CDL1000" />
        <meta
          name="description"
          content="CDL1000, Inc. a technology service platform presenting itself as a digital marketplace that provides a connection between consumers, agents, owner operators, and logistics partners."
        />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="https://storage.googleapis.com/cdl_website_assets/cdl.jpeg"
        />
        <meta
          property="og:description"
          content="CDL1000, Inc. a technology service platform presenting itself as a digital marketplace that provides a connection between consumers, agents, owner operators, and logistics partners."
        />
        <meta property="og:title" content="CDL1000" />
        <meta property="og:url" content="https://cdl1000.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="true"
        />
        <title>CDL1000</title>
      </Head>
      <GlobalContextProvider reducer={reducer} initialState={initState}>
        {/* <ChatLayout> */}
          <Component {...pageProps} />
        {/* </ChatLayout> */}
      </GlobalContextProvider>
    </>
  );
}

export default MyApp;
