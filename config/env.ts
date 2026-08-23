export const appEnv = {
  demoMode: process.env.DEMO_MODE !== "false",
  authSecret: process.env.AUTH_SECRET ?? "lockflow-demo-only-change-in-production",
  appUrl: process.env.NEXTAUTH_URL ?? process.env.APP_URL ?? "http://localhost:3000",
  databaseUrl: process.env.DATABASE_URL,
  stripeSecret: process.env.STRIPE_SECRET_KEY,
  mapboxToken: process.env.NEXT_PUBLIC_MAPBOX_TOKEN,
  mqttUrl: process.env.MQTT_BROKER_URL,
  mqttUser: process.env.MQTT_USERNAME,
  mqttPassword: process.env.MQTT_PASSWORD,
  smsProviderKey: process.env.SMS_PROVIDER_KEY,
  emailProviderKey: process.env.EMAIL_PROVIDER_KEY,
};

export function isDemoMode() {
  return appEnv.demoMode || !appEnv.databaseUrl;
}
