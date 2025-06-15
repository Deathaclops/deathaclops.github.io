const domain = window.location.hostname;
if (domain === "www.victrix.io") {
	const script = document.createElement('script');
	script.async = true;
	script.src = 'https://www.googletagmanager.com/gtag/js?id=G-7YD7XNKPNH';
	document.head.appendChild(script);
	window.dataLayer = window.dataLayer || [];
	function gtag(){dataLayer.push(arguments);}
	gtag('js', new Date());
	gtag('config', 'G-7YD7XNKPNH');
} // if domain == www.victrix.io