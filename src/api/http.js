const API_URL = import.meta.env.VITE_API_URL;

export async function httpPost(url, data){
    const res = await fetch(API_URL + url, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
            Authorization: localStorage.getItem("token")
                ? `Bearer ${localStorage.getItem("token")}`
                : ""
        },
        body: JSON.stringify(data)
    });

    if(!res.ok){
        throw await res.json();
    }
    return res.json();
}