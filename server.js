const http=require('http');
const {Server}=require('socket.io');
const server=http.createServer((req,res)=>{res.writeHead(200,{'content-type':'text/plain'});res.end('BOT HUNT multiplayer server is running');});
const io=new Server(server,{cors:{origin:'*'},pingInterval:10000,pingTimeout:5000});
const players=new Map();
io.on('connection',socket=>{
  socket.on('join',data=>{players.set(socket.id,{id:socket.id,name:String(data?.name||'Player').slice(0,18),x:0,z:0,hidden:false});broadcast();});
  socket.on('move',data=>{const p=players.get(socket.id);if(!p||!data)return;p.x=Math.max(-26,Math.min(26,Number(data.x)||0));p.z=Math.max(-25,Math.min(25,Number(data.z)||0));p.hidden=!!data.hidden;socket.broadcast.emit('playerMoved',p);});
  socket.on('disconnect',()=>{players.delete(socket.id);broadcast();});
});
function broadcast(){io.emit('state',{players:players.size,list:[...players.values()]});}
const port=process.env.PORT||3000;server.listen(port,'0.0.0.0',()=>console.log(`BOT HUNT server listening on ${port}`));
