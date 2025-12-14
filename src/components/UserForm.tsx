import { useEffect, useRef, useState } from "react";
import type UserType from "../types/user";
import { addUser, updateUser } from "../services/userServices";

const UserForm = ({ pushUser, editUser, setEditUser }: { pushUser: (user: UserType) => void , editUser: UserType | null, setEditUser: React.Dispatch<React.SetStateAction<UserType | null>>}) => {
    const [err, setErr] = useState<string>("");

    const unameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const pwdRef = useRef<HTMLInputElement>(null);

    useEffect(()=>{
        if (!unameRef?.current || !emailRef?.current || !pwdRef?.current || !editUser) {
            return
        }
        unameRef.current.value = editUser.name;
        emailRef.current.value = editUser.email;
        pwdRef.current.value = editUser.password;
    }, [editUser])

    const handeleAddUser = (e: { preventDefault: () => void }) => {
        e.preventDefault();
        setErr("");
        if (!unameRef?.current?.value || !emailRef?.current?.value || !pwdRef?.current?.value) {
            return setErr("missing values");
        }
        const user: UserType = {
            name: unameRef.current.value,
            email: emailRef.current.value,
            password: pwdRef.current.value,
        };

        addUser(user)
            .then((newUser) => pushUser(newUser))
            .catch((error) => setErr(error));

        unameRef.current.value = "";
        emailRef.current.value = "";
        pwdRef.current.value = "";
    };
    const handleEdit = (e: { preventDefault: () => void }) => {
        e.preventDefault();
        setErr("");
        if (!unameRef?.current?.value || !emailRef?.current?.value || !pwdRef?.current?.value) {
            return setErr("missing values");
        }
        const user: UserType = {
            name: unameRef.current.value,
            email: emailRef.current.value,
            password: pwdRef.current.value,
        };

        updateUser(user, editUser?._id ?? '')
            .then((newUser) => pushUser(newUser))
            .catch((error) => setErr(error));

        unameRef.current.value = "";
        emailRef.current.value = "";
        pwdRef.current.value = "";
        setEditUser(null)
    };

    const handleSubmit = editUser ? handleEdit : handeleAddUser

    return (
        <div>
            <form className='flex flex-col gap-2 text-2xl p-4 border rounded-2xl'>
                <input type='text' placeholder='username' ref={unameRef} />
                <input type='email' placeholder='email' ref={emailRef} />
                <input type='password' placeholder='password' ref={pwdRef} />
                {err && <p className='border border-red-800 rounded p-2 text-red-800 bg-red-200'>{err}</p>}
                <input onClick={handleSubmit} type='submit' value={editUser ? 'Edit User': 'Add User'} />
            </form>
        </div>
    );
};

export default UserForm;
