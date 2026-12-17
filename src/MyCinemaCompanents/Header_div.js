import React from 'react'


export default function Header_div({cine_prop}) {
    return (
        <div className='header-item'>
            <span className='label'>{cine_prop.navbar_name}</span>
            <strong className='value'>{cine_prop.navbar_value}</strong>
        </div>
    )
}
