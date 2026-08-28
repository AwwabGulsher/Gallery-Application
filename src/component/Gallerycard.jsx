import React from 'react'

export const Gallerycard = ({data}) => {
    return (
        <div className='bg-gray-700 w-[300px] h-[250px] rounded-2xl flex flex-col justify-around'>
            <div className=''>
                <img src={data.download_url}height={"300px"} width={"300px"} alt="" className='rounded-2xl' />
            </div>
                <h3 className='text-2xl text-white pt-2 text-center font-bold'>{data.author}</h3>
        </div>
    )
}
