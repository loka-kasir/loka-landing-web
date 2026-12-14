import handler from 'vinext/server/app-router-entry'

import { handleTanyaLoka, TANYA_LOKA_PATH, type TanyaLokaEnv } from './src/lib/tanyaLoka/server'

export default {
  fetch(...[request, env, ctx]: Parameters<typeof handler.fetch>) {
    const url = new URL(request.url)
    if (url.hostname === 'lokakasir.id') {
      url.protocol = 'https:'
      url.hostname = 'www.lokakasir.id'
      return Response.redirect(url, 307)
    }

    if (url.pathname === TANYA_LOKA_PATH) return handleTanyaLoka(request, env as TanyaLokaEnv)

    return handler.fetch(request, env, ctx)
  },
}
