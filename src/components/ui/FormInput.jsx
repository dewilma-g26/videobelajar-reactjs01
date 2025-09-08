import React from 'react';

const FormInput = ({ id, label, type, name, required, autocomplete }) => {
    return (
        <div className="form-group">
            <label htmlFor={id}>{label} <span className="required-star">*</span></label>
            <input
                type={type}
                id={id}
                name={name}
                required={required}
                autoComplete={autocomplete}
            />
        </div>
    );
};

export default FormInput;