type ProfileCard={
    nama : string;
    alamat : string;
    hobi : string;

}

const ProfileCard =()=>{

    const nama = "Ismi Agesta Istiqomah";
    const alamat = "Garut Kota";
    const hobi = "jalan-jalan";

    return (
        <div className='card'>
            <p>Nama : {nama} </p>
            <p>Alamat : {alamat}</p>
            <p>Hobby : {hobi}</p>
        </div>
    )}
    export default ProfileCard