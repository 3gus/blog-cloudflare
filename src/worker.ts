import { EmDashWorker } from "@emdash-cms/cloudflare/worker";

export { EmDashRoom, EmDashRoomSite, PluginBridge } from "@emdash-cms/cloudflare/worker";

const PRIMARY_ORIGIN = "https://mastrigus.com";

export default class extends EmDashWorker {
	// The workers.dev address would duplicate mastrigus.com, so public pages move
	// to the real domain. Admin stays open there while the old passkey is moved.
	override fetch(request: Request): Response | Promise<Response> {
		const url = new URL(request.url);
		if (url.hostname.endsWith(".workers.dev") && !url.pathname.startsWith("/_emdash")) {
			return Response.redirect(`${PRIMARY_ORIGIN}${url.pathname}${url.search}`, 301);
		}
		return super.fetch(request);
	}
}
