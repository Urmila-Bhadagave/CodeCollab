// // FILE: src/services/socketService.js 
// // Manages the single STOMP connection for the whole app 
// import SockJS from "sockjs-client"; 
// import { Client } from "@stomp/stompjs"; 
// let stompClient = null; 
// let connected = false; 
// const subscriptions = {}; 
// export function connect(token, onConnected) { 
// if (connected) { 
// onConnected?.(); 
//     return; 
//   } 
 
//   stompClient = new Client({ 
//     webSocketFactory: () => new SockJS("http://localhost:8081/ws"), 
//     connectHeaders: { 
//       Authorization: `Bearer ${token}`, 
//     }, 
//     reconnectDelay: 3000, 
//     onConnect: () => { 
//       connected = true; 
//       console.log("STOMP connected"); 
//       onConnected?.(); 
//     }, 
//     onStompError: (frame) => { 
//       console.error("STOMP error", frame); 
//     }, 
//     onDisconnect: () => { 
//       connected = false; 
//       console.log("STOMP disconnected"); 
//     }, 
//   }); 
 
//   stompClient.activate(); 
// } 
 
// export function disconnect() { 
//   stompClient?.deactivate(); 
//   connected = false; 
// } 
 
// // Subscribe to a topic, returns unsubscribe fn 
// export function subscribe(topic, callback) { 
//   if (!stompClient || !connected) { 
//     console.warn("Not connected yet, retrying..."); 
//     return () => {}; 
//   } 
 
//   if (subscriptions[topic]) { 
//     subscriptions[topic].unsubscribe(); 
//   } 
 
//   const sub = stompClient.subscribe(topic, (message) => { 
//     try { 
//       const body = JSON.parse(message.body); 
//       callback(body); 
//     } catch  { 
//       callback(message.body); 
//     } 
//   }); 
 
//   subscriptions[topic] = sub; 
//   return () => { 
//     sub.unsubscribe(); 
//     delete subscriptions[topic]; 
//   }; 
// } 
 
// // Send a message to the server 
// export function send(destination, body) { 
//   if (!stompClient || !connected) { 
//     console.warn("Cannot send — not connected"); 
//     return; 
//   } 
//   stompClient.publish({ 
//     destination, 
//     body: JSON.stringify(body), 
//   }); 
// } 
 
// export function isConnected() { 
//   return connected; 
// }

// FILE: src/services/socketService.js
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

let stompClient = null;
let connected = false;
const subscriptions = {};

export function connect(token, onConnected) {
  if (connected && stompClient?.connected) {
    onConnected?.();
    return;
  }

  stompClient = new Client({
    webSocketFactory: () => new SockJS("http://localhost:8081/ws"),
    connectHeaders: {
      Authorization: `Bearer ${token}`,
    },
    reconnectDelay: 3000,
    onConnect: () => {
      connected = true;
      console.log("STOMP connected");
      onConnected?.();
    },
    onStompError: (frame) => {
      console.error("STOMP error", frame);
    },
    onDisconnect: () => {
      connected = false;
      console.log("STOMP disconnected");
    },
  });

  stompClient.activate();
}

export function disconnect() {
  if (stompClient) {
    stompClient.deactivate();
  }
  connected = false;
  Object.keys(subscriptions).forEach((key) => delete subscriptions[key]);
}

export function subscribe(topic, callback) {
  if (!stompClient || !connected) {
    console.warn("Not connected yet, retrying...");
    // Return dummy unsubscribe
    return () => {};
  }

  // Unsubscribe existing if any
  if (subscriptions[topic]) {
    subscriptions[topic].unsubscribe();
    delete subscriptions[topic];
  }

  const sub = stompClient.subscribe(topic, (message) => {
    try {
      const body = JSON.parse(message.body);
      callback(body);
    } catch {
      callback(message.body);
    }
  });

  subscriptions[topic] = sub;
  return () => {
    sub.unsubscribe();
    delete subscriptions[topic];
  };
}

export function send(destination, body) {
  if (!stompClient || !connected) {
    console.warn("Cannot send — not connected");
    return;
  }
  stompClient.publish({
    destination,
    body: JSON.stringify(body),
  });
}

export function isConnected() {
  return connected;
}