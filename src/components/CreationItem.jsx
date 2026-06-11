import React from 'react'
import { useState } from 'react';
import Markdown from 'react-markdown';
import { Trash2 } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';


const CreationItem = ({ item, getToken, onDelete }) => {

    const [expanded, setExpanded] = useState(false);

    const deleteCreation = async () => {
        try {
            const { data } = await axios.post('/api/user/delete-creation', { id: item.id }, {
                headers: {
                    Authorization: `Bearer ${await getToken()}`
                }
            })
            if (data.success) {
                toast.success(data.message);
                onDelete(item.id);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    }

    return (
        <div onClick={() => setExpanded(!expanded)} className='p-4 max-w-5xl text-sm bg-white border border-gray-200 rounded-lg cursor-pointer'>
            <div className='flex justify-between items-center gap-4'>
                <div>
                    <h2>{item.prompt}</h2>
                    <p className='text-gray-500'>{item.type} - {new Date(item.created_at).toLocaleDateString()}</p>
                </div>
                <div className='flex gap-2'>
                    <button className='bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E40AF] px-4 py-1 rounded-full'>{item.type}</button>
                    <button onClick={(e) => { e.stopPropagation(); deleteCreation(); }} className='bg-red-50 border border-red-200 text-red-600 px-3 py-1 rounded-full hover:bg-red-100'>
                        <Trash2 className='w-4 h-4' />
                    </button>
                </div>
            </div>
            {
                expanded && (
                    <div>
                        {item.type === "image" ? (
                            <div>
                                <img src={item.content} alt="image" className='mt-3 w-full max-w-md' />
                            </div>
                        ) : (
                            <div className='mt-3 h-full overflow-y-scroll text-sm text-slate-700'>
                                <div className='reset-tw'>
                                    <Markdown>
                                        {item.content}
                                    </Markdown>
                                </div>

                            </div>
                        )
                        }
                    </div>
                )
            }

        </div>
    )
}

export default CreationItem
