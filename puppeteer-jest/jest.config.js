const config = {
	verbose     : true,
	preset      : 'jest-puppeteer',
	rootDir     : '.',
	testTimeout : 400000,
	testMatch   : [
		'<rootDir>/specs/*.spec.js'
	]
};

export default config;
