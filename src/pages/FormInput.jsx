 const FormInput = ({label, ...props})=>{
    return(
        <label className="block">
            <span  className="mb-1 block text-sm font-medium text-slate-700">
                {label}
            </span>
            <input {...props}  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"/>
        </label>
    )
}

export default FormInput;