import React from 'react'
import Header_div from './Header_div'

export default function Header({cine_props}) {
    return (
        <header className='cinema-header-box'>
            {
                cine_props.map((cine_prop)=>(
                    <Header_div key={cine_prop.navbar_name} cine_prop={cine_prop}/>
                ))
            }
        </header>
    )
}
