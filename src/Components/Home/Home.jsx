// const liste = [
//     {test: "1", nom: "Test 1 ", bool: false},  
//     {test: "2", nom: "Test 2 ", bool: true}, 
//     {test: "3", nom: "Test 3 ", bool: true}, 

// ]


export function Home(props)

{

    return (
        <>
        <p>Home</p>
        <p> {props.title ? props.title : 'HOME'} </p>
        {/* {
            liste.map(test => <p>{test.test} - {test.nom} - {test.bool ? '✅' : '❌'}</p>)
        } */}
        </>
    )
}