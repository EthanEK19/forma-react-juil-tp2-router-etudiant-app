import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import "./student.css";

function Student() {
  /*Liste des étudiants*/
     const [students, setStudents] = useState([
   {
     id: "12563",
     firstname: "Lucas",
     lastname: "Martin",
     age: 20,
     email: "lucas.martin@example.com",
     phone: "0612345601",
     address: "12 Rue Victor Hugo",
     city: "Lyon",
     country: "France",
     postalCode: "69001",
     program: "Informatique",
     year: 2,
     studentNumber: "ETU2025001",
     status: "Actif"
   },
   {
     id: "12564",
     firstname: "Emma",
     lastname: "Bernard",
     age: 21,
     email: "emma.bernard@example.com",
     phone: "0612345602",
     address: "8 Avenue des Fleurs",
     city: "Paris",
     country: "France",
     postalCode: "75015",
     program: "Mathématiques",
     year: 3,
     studentNumber: "ETU2025002",
     status: "Actif"
   },
   {
     id: "12565",
     firstname: "Hugo",
     lastname: "Petit",
     age: 19,
     email: "hugo.petit@example.com",
     phone: "0612345603",
     address: "5 Rue Pasteur",
     city: "Lille",
     country: "France",
     postalCode: "59000",
     program: "Physique",
     year: 1,
     studentNumber: "ETU2025003",
     status: "Actif"
   },
   {
     id: "12566",
     firstname: "Chloé",
     lastname: "Robert",
     age: 22,
     email: "chloe.robert@example.com",
     phone: "0612345604",
     address: "18 Rue Nationale",
     city: "Nantes",
     country: "France",
     postalCode: "44000",
     program: "Chimie",
     year: 4,
     studentNumber: "ETU2025004",
     status: "Actif"
   },
   {
     id: "12567",
     firstname: "Nathan",
     lastname: "Richard",
     age: 20,
     email: "nathan.richard@example.com",
     phone: "0612345605",
     address: "22 Boulevard Voltaire",
     city: "Marseille",
     country: "France",
     postalCode: "13001",
     program: "Informatique",
     year: 2,
     studentNumber: "ETU2025005",
     status: "Actif"
   },
   {
     id: "12568",
     firstname: "Léa",
     lastname: "Moreau",
     age: 23,
     email: "lea.moreau@example.com",
     phone: "0612345606",
     address: "9 Rue Gambetta",
     city: "Bordeaux",
     country: "France",
     postalCode: "33000",
     program: "Économie",
     year: 5,
     studentNumber: "ETU2025006",
     status: "Diplômé"
   },
   {
     id: "12569",
     firstname: "Thomas",
     lastname: "Simon",
     age: 21,
     email: "thomas.simon@example.com",
     phone: "0612345607",
     address: "41 Rue de la République",
     city: "Toulouse",
     country: "France",
     postalCode: "31000",
     program: "Informatique",
     year: 3,
     studentNumber: "ETU2025007",
     status: "Actif"
   },
   {
     id: "12570",
     firstname: "Sarah",
     lastname: "Laurent",
     age: 20,
     email: "sarah.laurent@example.com",
     phone: "0612345608",
     address: "15 Rue Carnot",
     city: "Nice",
     country: "France",
     postalCode: "06000",
     program: "Biologie",
     year: 2,
     studentNumber: "ETU2025008",
     status: "Actif"
   },
   {
     id: "12571",
     firstname: "Louis",
     lastname: "Michel",
     age: 19,
     email: "louis.michel@example.com",
     phone: "0612345609",
     address: "30 Rue des Écoles",
     city: "Rennes",
     country: "France",
     postalCode: "35000",
     program: "Histoire",
     year: 1,
     studentNumber: "ETU2025009",
     status: "Actif"
   },
   {
     id: "12572",
     firstname: "Camille",
     lastname: "Garcia",
     age: 22,
     email: "camille.garcia@example.com",
     phone: "0612345610",
     address: "11 Rue Lafayette",
     city: "Grenoble",
     country: "France",
     postalCode: "38000",
     program: "Droit",
     year: 4,
     studentNumber: "ETU2025010",
     status: "Actif"
   },
   {
     id: "12573",
     firstname: "Jules",
     lastname: "David",
     age: 21,
     email: "jules.david@example.com",
     phone: "0612345611",
     address: "44 Rue des Lilas",
     city: "Dijon",
     country: "France",
     postalCode: "21000",
     program: "Informatique",
     year: 3,
     studentNumber: "ETU2025011",
     status: "Actif"
   },
   {
     id: "12574",
     firstname: "Manon",
     lastname: "Roux",
     age: 20,
     email: "manon.roux@example.com",
     phone: "0612345612",
     address: "6 Rue de la Gare",
     city: "Angers",
     country: "France",
     postalCode: "49000",
     program: "Psychologie",
     year: 2,
     studentNumber: "ETU2025012",
     status: "Actif"
   },
   {
     id: "12575",
     firstname: "Enzo",
     lastname: "Vincent",
     age: 23,
     email: "enzo.vincent@example.com",
     phone: "0612345613",
     address: "13 Rue Colbert",
     city: "Tours",
     country: "France",
     postalCode: "37000",
     program: "Gestion",
     year: 5,
     studentNumber: "ETU2025013",
     status: "Stage"
   },
   {
     id: "12576",
     firstname: "Clara",
     lastname: "Fournier",
     age: 19,
     email: "clara.fournier@example.com",
     phone: "0612345614",
     address: "2 Rue Victor Basch",
     city: "Caen",
     country: "France",
     postalCode: "14000",
     program: "Arts",
     year: 1,
     studentNumber: "ETU2025014",
     status: "Actif"
   },
   {
     id: "12577",
     firstname: "Mathis",
     lastname: "Girard",
     age: 22,
     email: "mathis.girard@example.com",
     phone: "0612345615",
     address: "27 Rue Jean Jaurès",
     city: "Reims",
     country: "France",
     postalCode: "51100",
     program: "Informatique",
     year: 4,
     studentNumber: "ETU2025015",
     status: "Actif"
   },
   {
     id: "12578",
     firstname: "Zoé",
     lastname: "Andre",
     age: 21,
     email: "zoe.andre@example.com",
     phone: "0612345616",
     address: "17 Rue de Metz",
     city: "Metz",
     country: "France",
     postalCode: "57000",
     program: "Marketing",
     year: 3,
     studentNumber: "ETU2025016",
     status: "Actif"
   },
   {
     id: "12579",
     firstname: "Noah",
     lastname: "Lefevre",
     age: 20,
     email: "noah.lefevre@example.com",
     phone: "0612345617",
     address: "3 Rue du Port",
     city: "Brest",
     country: "France",
     postalCode: "29200",
     program: "Réseaux",
     year: 2,
     studentNumber: "ETU2025017",
     status: "Actif"
   },
   {
     id: "12580",
     firstname: "Inès",
     lastname: "Mercier",
     age: 22,
     email: "ines.mercier@example.com",
     phone: "0612345618",
     address: "25 Rue de Strasbourg",
     city: "Strasbourg",
     country: "France",
     postalCode: "67000",
     program: "Médecine",
     year: 4,
     studentNumber: "ETU2025018",
     status: "Actif"
   },
   {
     id: "12581",
     firstname: "Paul",
     lastname: "Blanc",
     age: 23,
     email: "paul.blanc@example.com",
     phone: "0612345619",
     address: "40 Rue Saint-Pierre",
     city: "Montpellier",
     country: "France",
     postalCode: "34000",
     program: "Architecture",
     year: 5,
     studentNumber: "ETU2025019",
     status: "Stage"
   },
   {
     id: "12582",
     firstname: "Eva",
     lastname: "Chevalier",
     age: 20,
     email: "eva.chevalier@example.com",
     phone: "0612345620",
     address: "14 Rue des Acacias",
     city: "Orléans",
     country: "France",
     postalCode: "45000",
     program: "Informatique",
     year: 2,
     studentNumber: "ETU2025020",
     status: "Actif"
   }
 ]);

   const {id} = useParams();
   const [currentStudent,setCurrentStudent] = useState(0);

    useEffect(() => {
        const student = students.find(student => student.id === id);
        setCurrentStudent(student);
    }, [id]);

   return (
     <div className="student-page">

        <div className="student-header">

            <div className="student-avatar">
                👨‍🎓
            </div>

            <div className="student-info">
                <h1>
                    {currentStudent.firstname} {currentStudent.lastname}
                </h1>

                <p className="mail">
                    {currentStudent.email}
                </p>
            </div>

            <div className="student-age">
                🎂 {currentStudent.age} ans
            </div>

        </div>

        <div className="cards">

            <div className="card">
                <h2>📍 Coordonnées</h2>

                <p>📞 {currentStudent.phone}</p>
                <p>🏠 {currentStudent.address}</p>
                <p>🏙️ {currentStudent.city}</p>
                <p>🌍 {currentStudent.country}</p>
                <p>📮 {currentStudent.postalCode}</p>
            </div>

            <div className="card">
                <h2>🎓 Scolarité</h2>

                <p>📚 {currentStudent.program}</p>
                <p>🗓️ Année {currentStudent.year}</p>
                <p>🪪 {currentStudent.studentNumber}</p>
                <p>✅ {currentStudent.status}</p>
            </div>

        </div>

    </div>
     )
     
}

export default Student;