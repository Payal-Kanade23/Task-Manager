 const  Card = ({title, subtitle, children}) =>{
    return(
        <div  className="mx-auto w-[40%] max-w-md rounded-2xl border border-slate-200 bg-white/90 p-8 shadow-xl backdrop-blur">
            <h1  className="text-2xl font-bold text-slate-900">{title}</h1>
            <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
            <div className="mt-6 ">{children}</div>
        </div>
    )
}

export default Card;