import React from 'react'

function ButtonComp({ title, onclick, className, disabled }) {
    return (
        <button disabled={disabled} onClick={onclick} className={`${className}`}>
            {title}
        </button>
    )
}

export default ButtonComp