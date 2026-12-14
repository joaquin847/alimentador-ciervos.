import { DurableObject } from "cloudflare:workers";

export default {
async fetch(request, env) {
return new Response(
"Alimentador de ciervos: Worker funcionando."
);
}
};

export class MqttBridge extends DurableObject {
constructor(ctx, env) {
super(ctx, env);
}

async fetch(request) {
return new Response(
"Durable Object creado correctamente."
);
}
}
