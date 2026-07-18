export function GET(request: Request) { return Response.redirect(new URL("/feed", request.url), 308); }
