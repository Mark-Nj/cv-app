let personalInfo = [
    {
        name: 'fullName',
        label: 'Full Name',
        type: 'text',
        placeHolder: 'Enter your full name',
    },
    {
        name: 'email',
        label: 'Email Address',
        type: 'email',
        placeHolder: 'e.g., user@example.com',
    },
    {
        name: 'age',
        label: 'Age',
        type: 'number',
        placeHolder: 'Enter your age'
    }
];

export default function PersonalInfo() {

    
    return (
        <fieldset>
            <legend>Personal Info</legend>
            {personalInfo.map(
                (info) => (<div key={info.name}>
                    <label htmlFor={info.name}>{info.label  + ': '}</label>
                    <input id={info.name} name={info.name} type={info.type} placeholder={info.placeHolder}/>
                </div>)
                )}
        </fieldset>
    );
}