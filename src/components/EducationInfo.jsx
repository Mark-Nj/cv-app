const eduactionInfo = [
    {
        name: 'InstitutionName',
        label: 'Institution Name',
        type: 'text',

    },
    {
        name: 'course',
        label: 'Title of Study',
        type: 'text',

    },
    {
        name: 'dateOfStudy',
        label: 'Date of Study',
        type: 'date',
    },
];

function EducationInfo() {
    return (
        <fieldset>
            <legend>Education</legend>
            {
                eduactionInfo.map((info) => (
                <div key={info.name}>
                    <label htmlFor={info.name}>{info.label + ": "}</label>
                    <input name={info.name} id={info.name} type={info.type}/>
                </div>
                ))
            }
        </fieldset>
    );
}

export default EducationInfo