import React from 'react'

const StudentRecords = ({ data }) => {
    return (
        <div className='min-h-screen'>
            <h1 className='text-center font-bold text-xl'>Students Records MS</h1>
            {data && data.map((std) =>
                <div className="m-4 bg-gray-400 p-3 w-330 flex justify-between">
                    <div key={std.id} >{std.id}</div>
                    <div>{std.name}</div>
                    {/* <div>{std.age}</div> */}
                    {/* <div>{std.email}</div> */}
                    <button className='py-1 px-3 rounded bg-yellow-500 text-white text-md hover:cursor-pointer'>Details</button>
                </div>
            )}
        </div>
    )
}

export default StudentRecords