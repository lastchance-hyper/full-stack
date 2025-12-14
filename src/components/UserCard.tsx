import { deleteUser } from "../services/userServices";
import type UserType from "../types/user";

const UserCard = ({ user, setEditUser }: { user: UserType, setEditUser: React.Dispatch<React.SetStateAction<UserType | null>> }) => {

    const handleDelete = ()=>{
        if(!user._id ) return
        deleteUser(user._id)
        window.location.reload()
    }

    return (
        <div className='flex relative w-lg h-[180px] rounded-xl border border-gray-600'>
            <button onClick={handleDelete} className="text-2xl absolute top-2 right-2">❌</button>
            <button onClick={()=>setEditUser(user)} className="text-2xl absolute top-10 right-2">🖋️</button>
            <img className='h-[180px] w-[180px] rounded-l-xl object-cover' src='https://www.pngall.com/wp-content/uploads/15/User-PNG-Photos.png' alt='' />
            <div className='flex flex-col  p-3 text-2xl'>
                <p className='text-bold text-blue-950'>{user.name}</p>
                <p className='text-lg '>{user.email}</p>
                {user.createdAt && <p className='text-sm text-gray-600'>created : {user.createdAt.toLocaleString()}</p>}
            </div>
        </div>
    );
};

export default UserCard;
