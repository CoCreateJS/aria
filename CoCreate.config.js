module.exports = {
	organizationId: "",
	key: "",
	host: "",
	sources: [
		{
			array: "files",
			object: {
				name: "index.html",
				path: "/docs/aria",
				pathname: "/docs/aria/index.html",
				src: "{{./docs/index.html}}",
				host: ["*"],
				directory: "aria",
				"content-type": "{{content-type}}",
				public: "true"
			}
		}
	]
};
