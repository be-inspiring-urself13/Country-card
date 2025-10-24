function Loading() {
    return(
        <div className="flex flex-col justify-center items-center h-screen font-semibold">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid"></div>
            <h1 className="mt-4 text-3xl">Loading...</h1>
        </div>
    )
}

export default Loading

