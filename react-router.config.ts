import type { Config } from "@react-router/dev/config";

export default {
  future: {
    unstable_dev: true,
  },
  prerender: [
    "/",
  ],
} satisfies Config;
