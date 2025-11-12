const experienceFields = [
    {
        name: 'companyName',
        label: 'Company Name',
        type: 'text',
    },
    {
        name: 'jobTitle',
        label: 'Job Title',
        type: 'text',
    },
    {
        name: 'responsibilities',
        label: 'Main Responsibilities',
        type: 'textfield',
    },
    {
        name: 'startDate',
        label: 'Date from when you worked for that company',
        type: 'date',
    },
    {
        name: 'endDate',
        label: 'Date until when you worked for that company',
        type: 'date',
    },
];

function ExperienceInfo() {
    return (
        <fieldset>
            <legend>Experience</legend>
            {
                experienceFields.map(
                    (field) => (
                        <div key={field.name}>
                            <label htmlFor={field.name}>{field.label + ": "}</label>
                            <input type={field.type} id={field.name}/>
                        </div>
                    )
                )
            }
        </fieldset>
    );
}

export default ExperienceInfo