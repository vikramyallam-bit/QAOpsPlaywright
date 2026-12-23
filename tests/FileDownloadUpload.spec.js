const Exceljs=require('exceljs');
const {test ,expert,expect}=require('@playwright/test');


async function writeExcelTest(searchText,replaceText,change,filepath){
   
   const workbook=new Exceljs.Workbook();
    await workbook.xlsx.readFile(filepath);
    const worksheet=await workbook.getWorksheet('Sheet1');
    const output=await readExcel(worksheet,searchText);
    const cell=worksheet.getCell( output.row,output.column+change.colChange);
    cell.value=replaceText;
    await workbook.xlsx.writeFile(filepath);
}

async function readExcel(worksheet,searchText)
{

    let output={row:-1,column:-1}
    await worksheet.eachRow((row,rowNumber)=>
    {
      row.eachCell((cell,colNumber)=>
      { 
        if(cell.value===searchText)
        {
        output.row=rowNumber;
        output.column=colNumber;
        console.log(cell.value);
        }

      })

})
  return output;
}

   


test('Upload download excel validation',async ({page})=>
{
   const textSearch="Mango";
   const updateValue='450';

  await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
  const downloadPromise= page.waitForEvent('download');
  
  await page.getByRole('button',{name:'Download'}).click();
  await page.waitForTimeout(20000);
  const download = await downloadPromise;
  await download.saveAs("C:\\Users\\gopig\\Downloads\\download (1).xlsx");
  //await download.path();
 await  writeExcelTest("Mango",450,{rowChange:0,colChange:2},"C:\\Users\\gopig\\Downloads\\download (1).xlsx");
  await page.locator("#fileinput").click();
  await page.locator("#fileinput").setInputFiles("C:\\Users\\gopig\\Downloads\\download (1).xlsx");
  const textLocator=page.getByText(textSearch);
  const desiredRow=page.getByRole('row').filter({has:textLocator});
  await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);
})