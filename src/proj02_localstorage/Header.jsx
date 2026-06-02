export default function Header(){
    return(
        <div>
            <h4>오늘은</h4>
            <h2>{new Date().toLocaleDateString("ko-KR",{
                year: "numeric",
                month: "long",
                day: "numeric",
                weekday: "long"
            })}</h2>
        </div>
    );
}