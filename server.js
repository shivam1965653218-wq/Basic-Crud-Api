const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('My first Api is running!');
});

app.use(express.json());

let students=[
    {id:1, name:'John Doe', age:20},
    {id:2, name:'Jane Smith', age:22},
    {id:3, name:'Mike Johnson', age:21}
];

//get all students from api 
app.get('/api/students', (req, res) => {
    res.status(200).json({
        message: 'Students retrieved successfully',
        data: students
    });

    });

// get students by id from api
app.get('/api/students/:id', (req, res) => {
    const id = Number(req.params.id);
    const student = students.find(s => s.id === id);
    if(!student)
    {
        res.status(404).json({
            message:'Student not found'
        })
    }
    else
    {
        return res.status(200).json({
            message:'Student retrieved successfully',
            data: student
        })
    }
})    

// post api for creating new student
app.post('/api/students/',(req,res)=>{

    const {id,name,age} = req.body;
    
    if(!id || !name || !age)
    {
       return res.status(400).json({
            message:'Please provide id, name and age'
        })
    }
    else
    {
        const newStudent = {id,name,age};
        students.push(newStudent);
        return res.status(201).json({
            message:'Student created successfully',
            data: newStudent
        })  
    }
})

// put request for updating the student record by id using api
app.put('/api/students/:id',(req,res)=>{
    const id =Number(req.params.id);
    const student = students.find((s)=>s.id===id);
    if(!student)
    {
        return res.status(404).json({
            message:"Student not found"
        })
    }
    else
    {
        const {name,age} = req.body;
        if(!name || !age)
        {
            return res.status(400).json({
                message:'Please provide name and age'
            })
        }
        else
        {
            student.name=name;
            student.age=age;
           return res.status(200).json({
                message:'student updated successfully',
                data: student
            })
        }
    }

})


//delete students from api by id
app.delete('/api/students/:id',(req,res)=>{
    const id =Number(req.params.id);
    const student= students.find((s)=>s.id===id);
    if(!student)
    {
        return res.status(404).json({
            message:"Student not found"
        })
    }
    else
    {
       students = students.filter((s)=>s.id!==id);
       return res.status(200).json({
            message:'Student deleted successfully'
        })
    }
})


app.get('/api', (req, res) => {
    res.json({ message: 'Hello from the API!' });
});

app.listen(5000,() => {
    console.log('Server is running on port 5000');
});