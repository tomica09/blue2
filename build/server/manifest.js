const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([".well-known/appspecific/com.chrome.devtools.json","favicon.png","robots.txt"]),
	mimeTypes: {".json":"application/json",".png":"image/png",".txt":"text/plain"},
	_: {
		client: {"start":"_app/immutable/entry/start.DWoxiv6z.js","app":"_app/immutable/entry/app.DoI-dy62.js","imports":["_app/immutable/entry/start.DWoxiv6z.js","_app/immutable/chunks/entry.D0W8PJwP.js","_app/immutable/chunks/scheduler.BvLojk_z.js","_app/immutable/entry/app.DoI-dy62.js","_app/immutable/chunks/scheduler.BvLojk_z.js","_app/immutable/chunks/index.D6d99cBp.js"],"stylesheets":[],"fonts":[],"uses_env_dynamic_public":false},
		nodes: [
			__memo(() => import('./chunks/0-DuMNZGyv.js')),
			__memo(() => import('./chunks/1-tjk13vQS.js')),
			__memo(() => import('./chunks/2-BYmXKkpL.js')),
			__memo(() => import('./chunks/4-0J5cJT21.js')),
			__memo(() => import('./chunks/5-8LO0NMAr.js')),
			__memo(() => import('./chunks/6-xwhmSYul.js')),
			__memo(() => import('./chunks/7-6GsYJ1Yv.js'))
		],
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			},
			{
				id: "/play",
				pattern: /^\/play\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/play/[roomcode]",
				pattern: /^\/play\/([^/]+?)\/?$/,
				params: [{"name":"roomcode","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/play/[roomcode]/start",
				pattern: /^\/play\/([^/]+?)\/start\/?$/,
				params: [{"name":"roomcode","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/play/[roomcode]/start/[playerId]",
				pattern: /^\/play\/([^/]+?)\/start\/([^/]+?)\/?$/,
				params: [{"name":"roomcode","optional":false,"rest":false,"chained":false},{"name":"playerId","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 6 },
				endpoint: null
			}
		],
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();

const prerendered = new Set(["/about"]);

const base = "";

export { base, manifest, prerendered };
//# sourceMappingURL=manifest.js.map
