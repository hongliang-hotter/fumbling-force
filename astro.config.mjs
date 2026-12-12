// @ts-check
import { defineConfig } from 'astro/config';

import netlify from '@astrojs/netlify';

import react from '@astrojs/react';

//  https://astro.build/config
export default defineConfig({
     output: 'static', 
    //  这是动态页面用的适配器，在用了Service worker 后，书的详情页，显示不了所以改成static
    //  output: 'server' ,
      //  adapter: netlify(),这是动态页面用的适配器
      trailingSlash: 'always',  // ← 统一加尾斜杠
  integrations: [react()]
});

// import { defineConfig } from 'astro/config';
// import node from '@astrojs/node';

// export default defineConfig({
//   output: 'server',
//   adapter: node({ mode: 'standalone' }),
// });