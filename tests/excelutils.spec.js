const Exceljs=require('exceljs');

async function excelTest(){
const workbook=new Exceljs.Workbook();
await workbook.xlsx.readFile("C:\\Users\\gopig\\Downloads\\download (1).xlsx");
const worksheet=await workbook.getWorksheet('Sheet1');
await worksheet.eachRow((row,rowNumber)=>
    {
      row.eachCell((cell,colNumber)=>
      {
        console.log(cell.value);

      })

})
}

excelTest();