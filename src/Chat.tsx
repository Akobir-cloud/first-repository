// import { useEffect, useState } from "react";
// import {  realtimeDataBase } from "./firebase/firebase";
// import { onValue, push, ref, remove, set, update } from "firebase/database";
// import type { Messages } from "./categoryType";

 
 

 

// const Chat = () => {
//    useEffect(() => {
//     const messagesRef = ref(realtimeDataBase, 'messages/');
//     const unsubscribe = onValue(messagesRef, (snapshot) => {
//       const data = snapshot.val();
//       if (data) {
//         const list = Object.keys(data).map(key => ({
//           id: key,
//           ...data[key]
//         }));
//         setMessages(list);
//       } else {
//         setMessages([]);
//       }
//     });
//     return () => unsubscribe();
//   }, []);

//     const [messages, setMessages] = useState<Messages[]>([])
//     const [title, setTitle] = useState("")
//     const [editingId, setEditingId] = useState<string | null>(null);
//     const currentUser = sessionStorage.getItem("currentUser");


//       const sendMessage = () => {
//     const messagesRef = ref(realtimeDataBase, 'messages/');
//     const newMessageRef = push(messagesRef); 
    
//     set(newMessageRef, {
//       text: title,
//       user: currentUser
//     });
//     setTitle("")
//   };


//    const deleteMessage = (id: string) => {
//     const itemRef = ref(realtimeDataBase, `messages/${id}`);
//     remove(itemRef);
//   };
  
// const updateMessage = async (id: string) => {
//   const messageRef = ref(realtimeDataBase, `messages/${id}`);

//   try {
//     await update(messageRef, {
//       text: title,
//       user: currentUser
//     });

//     setTitle("");
//     setEditingId(null);

//   } catch (error) {
//   }
// };


  
//   return (
//     <div className="container p-4">
//       <div className="bg-white shadow-md rounded-lg max-w-3xl w-full mx-auto">
//         <div className="p-4 border-b bg-blue-500 text-white rounded-t-lg flex justify-between items-center">
//           <p className="text-xl font-semibold mb-0">Chat app</p>
//           <button data-bs-theme="dark" className="btn btn-close"></button>
//         </div>
//         <div className="p-4 h-100 overflow-y-auto">
//         {messages.map((m)=>(
       
//           <div className={`mb-2  ${m.user === currentUser ? "text-right" : "text-left"}`}>
//   <div className="relative inline-block">
    
   

//   <p
//     className={`rounded-lg py-2 px-4 ${
//       m.user === currentUser
//         ? "bg-blue-500 text-white"
//         : "bg-gray-300 text-black"
//     }`}
//   >
//     {m.text}
//   </p>

//     <button
//       className="absolute -top-2 -right-2  bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs" style={{borderRadius:"50%"}}
//       onClick={() => deleteMessage(m.id)}
//     >
//       x
//     </button>

//      <button
//       className="absolute -top-2  right-4 bg-yellow-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs" style={{borderRadius:"50%"}}
//       onClick={() => {
//          setTitle(m.text);
//     setEditingId(m.id);
//     }}>✏️</button>

//   </div>
// </div>

//         ))}
//         </div>

        
//         <div className="p-4 border-t flex">
//           <input
//             type="text"
//             placeholder="Type a message..."
//             className="w-full px-3 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500" onChange={(e)=>setTitle(e.target.value) } value={title}
//           />
//          <button
//   onClick={() => {
//     console.log("editingId:", editingId);

//     if (editingId !== null) {
//       updateMessage(editingId);
//     } else {
//       sendMessage();
//     }
//   }}
//   className="bg-blue-500 text-white px-4 py-2 rounded-r-md"
// >
//   {editingId ? "Update" : "Send"}
// </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Chat;


import { push, ref, set } from "firebase/database";
import { realtimeDataBase } from "./firebase/firebase";
import { useState } from "react";
import { useAuthContext } from "./providers/authProviders";

const Chat = () => {
 
const [message,setMessage]=useState("")
 const { user } = useAuthContext();

const handleSaveMessage = () => {
    const messagesRef = ref(realtimeDataBase, 'messages/');
    const newMessageRef = push(messagesRef); // ID yaratadi
    
    
    set(newMessageRef, {
     message,
     userId:user?.uid
    });
  };




  return (
    <div className="container p-4">
      <div className="bg-white shadow-md rounded-lg max-w-3xl w-full mx-auto">
        {/* header */}
        <div className="p-4 border-b bg-blue-500 text-white rounded-t-lg flex justify-between items-center">
          <p className="text-xl font-semibold mb-0">Chat app</p>
          <button data-bs-theme="dark" className="btn btn-close"></button>
        </div>
        {/* messages box */}
        <div className="p-4 h-100 overflow-y-auto">
          <div className="mb-2 text-right">
            <p className="bg-blue-500 text-white rounded-lg py-2 px-4 inline-block">
              Salom
            </p>
          </div>
          <div className="mb-2">
            <p className="bg-gray-200 text-gray-700 rounded-lg py-2 px-4 inline-block">
              Salom yaxshimisan?
            </p>
          </div>
          <div className="mb-2 text-right">
            <p className="bg-blue-500 text-white rounded-lg py-2 px-4 inline-block">
              bu qanaqa loyiha?
            </p>
          </div>
          <div className="mb-2">
            <p className="bg-gray-200 text-gray-700 rounded-lg py-2 px-4 inline-block">
              bu chat loyihasi
            </p>
          </div>
          <div className="mb-2 text-right">
            <p className="bg-blue-500 text-white rounded-lg py-2 px-4 inline-block">
              tushinarli, rahmat!
            </p>
          </div>
          <div className="mb-2">
            <p className="bg-gray-200 text-gray-700 rounded-lg py-2 px-4 inline-block">
              Arzimaydi, sog' bo'ling.
            </p>
          </div>
        </div>
        {/* send message form */}
        <div className="p-4 border-t flex">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            type="text"
            placeholder="Type a message..."
            className="w-full px-3 py-2 border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button onClick={handleSaveMessage} className="bg-blue-500 text-white px-4 py-2 rounded-r-md hover:bg-blue-600 transition duration-300">
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;