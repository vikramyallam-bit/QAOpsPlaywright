const Exceljs=require('exceljs');


async function excelTest(){
    let output={row:-1,column:-1}
   const workbook=new Exceljs.Workbook();
await workbook.xlsx.readFile("C:\\Users\\gopig\\Downloads\\download (1).xlsx");
const worksheet=await workbook.getWorksheet('Sheet1');
await worksheet.eachRow((row,rowNumber)=>
    {
      row.eachCell((cell,colNumber)=>
      {
        if(cell.value==="Apple")
        {
        output.row=rowNumber;
        output.column=colNumber;
        console.log(cell.value);
        }

      })

})
const cell=worksheet.getCell( output.row,output.column);
cell.value="Iphoe";
await workbook.xlsx.writeFile("C:\\Users\\gopig\\Downloads\\download (1).xlsx");
}


excelTest();