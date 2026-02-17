import {createConnection} from '../../lib/db'
import {NextResponse} from 'next/server'

export async function GET() {
    try{
        const db = await createConnection()
        const sql = "SELECT * FROM STUDENT"
        const [rows] = await db.query(sql)
        return NextResponse.json({students: rows}, {status: 200})
    }catch(error){
        console.log(error)
        return NextResponse.json({message: 'Internal Server Error'}, {status: 500})
    }
}