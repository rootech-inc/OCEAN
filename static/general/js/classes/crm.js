class Crm {
    constructor() {
        let api_int = '/crm/api/';
    }
    newScreen() {
        let html = `
            <div class="container"><div class="row" style="height: 20vh">
                <div class="col-sm-6"><button class="btn btn-outline-info w-100 h-100">Follow Up</button></div>
                <div class="col-sm-6"><button onclick="crm.newLog()" class="btn btn-outline-success w-100 h-100">New Response</button></div>
            </div></div>
        `

        pop.setTitleText("Customer Response")
        pop.setBodyHtml(html)
        pop.show()
    }
    newLog() {

        let form = '';
        let sectors = this.getSector('*');
        if (anton.IsRequest(sectors)) {
            // amake sectors
            let sec_options = `<option value="0">Select Sector</option>`
            let secs = sectors['message'];
            for (let sc = 0; sc < secs.length; sc++) {
                let sec = secs[sc];
                sec_options += `<option value="${sec['pk']}" >${sec['name']}</option>`
            }

            // get positions
            let positions = this.getPosition('*');
            if (anton.IsRequest(positions)) {
                let posts = positions['message'];
                let post_options = `<options>Select Position</options>`;
                for (let po = 0; po < posts.length; po++) {
                    let post = posts[po];
                    post_options += `<option value="${post['pk']}">${post['name']}</option>`
                }

                // create form now
                // Modern & mobile-friendly, focus on layout and html

                // Section: Sector & Company Name
                let secomp = `
                    <div class="row g-3 mb-3">
                        <div class="col-md-6 col-12">
                            <label class="form-label fw-semibold text-primary" for="sector">
                                <i class="fa fa-layer-group me-1"></i> Sector
                            </label>
                            <select id="sector" name="sector" class="form-select" required>
                                ${sec_options}
                            </select>
                        </div>
                        <div class="col-md-6 col-12">
                            <label class="form-label fw-semibold text-primary" for="company_name">
                                <i class="fa fa-building me-1"></i> Company Name
                            </label>
                            <input type="text" id="company_name" name="company_name" class="form-control"
                                placeholder="Company Name" required autocomplete="off">
                        </div>
                    </div>
                `;

                // Section: Contact Person, Position, Phone, Email
                let contact = `
                    <div class="row g-3 mb-3">
                        <div class="col-md-6 col-12">
                            <label class="form-label fw-semibold" for="contact_person">
                                <i class="fa fa-user me-1"></i> Contact Person
                            </label>
                            <input type="text" id="contact_person" name="contact_person" class="form-control" 
                                placeholder="Contact Person" required autocomplete="off">
                        </div>
                        <div class="col-md-6 col-12">
                            <label class="form-label fw-semibold" for="position">
                                <i class="fa fa-briefcase me-1"></i> Position
                            </label>
                            <select id="position" name="position" class="form-select" required>
                                ${post_options}
                            </select>
                        </div>
                        <div class="col-md-6 col-12">
                            <label class="form-label fw-semibold" for="phone">
                                <i class="fa fa-phone me-1"></i> Phone
                            </label>
                            <input type="text" id="phone" name="phone" inputmode="numeric" maxlength="10"
                                class="form-control" placeholder="10-digit Phone" required autocomplete="off">
                        </div>
                        <div class="col-md-6 col-12">
                            <label class="form-label fw-semibold" for="email">
                                <i class="fa fa-envelope me-1"></i> Email
                            </label>
                            <input type="email" id="email" name="email" class="form-control"
                                placeholder="Email Address" required autocomplete="off">
                        </div>
                    </div>
                `;

                // Section: City & Suburb
                let region = `
                    <div class="row g-3 mb-3">
                        <div class="col-md-6 col-12">
                            <label class="form-label fw-semibold text-info" for="city">
                                <i class="fa fa-map-marker-alt me-1"></i> City
                            </label>
                            <select class="form-select" id="city" name="city" onchange="crm.loadSuburbForLog()" required></select>
                        </div>
                        <div class="col-md-6 col-12">
                            <label class="form-label fw-semibold text-info" for="suburb">
                                <i class="fa fa-street-view me-1"></i> Suburb
                            </label>
                            <select id="suburb" name="suburb" class="form-select" required></select>
                        </div>
                    </div>
                `;

                // Section: Address
                let address = `
                    <div class="mb-3">
                        <label class="form-label fw-semibold" for="address">
                            <i class="fa fa-location-arrow me-1"></i> Address
                        </label>
                        <textarea id="address" name="address" rows="3" class="form-control" required placeholder="Address"></textarea>
                    </div>
                `;

                // Section: Flag/Follow-up
                let flag = `
                    <div class="mb-3">
                        <label class="form-label fw-semibold text-info" for="flag">
                            <i class="fa fa-flag me-1"></i> Flag
                        </label>
                        <select id="flag" onchange="followUpCheck()" name="flag" class="form-select" required>
                            <option value="0" selected disabled>Select Flag</option>
                            <option value="success">Reachable</option>
                            <option value="unreachable">Unreachable</option>
                        </select>
                    </div>
                `;
                let f_date = `<div id="f_date"></div>`;

                let follow_flag = `
                    <div class="row g-3 mb-3">
                        <div class="col-md-6 col-12">${flag}</div>
                        <div class="col-md-6 col-12 align-self-end">${f_date}</div>
                    </div>
                `;

                // Section: Subject
                let subject = `
                    <div class="mb-3">
                        <label class="form-label fw-semibold" for="subject">
                            <i class="fa fa-info-circle me-1"></i> Subject
                        </label>
                        <input type="text" id="subject" name="subject" class="form-control" required placeholder="Enter subject">
                    </div>
                `;

                // Section: Details
                let details = `
                    <div class="mb-3">
                        <label class="form-label fw-semibold" for="details">
                            <i class="fa fa-align-left me-1"></i> Details / Description
                        </label>
                        <textarea id="details" name="details" rows="5" class="form-control" required placeholder="Enter details here"></textarea>
                    </div>
                `;

                // Concatenate all sections in order (form markup)
                form += secomp;
                form += contact;
                form += region;
                form += address;
                form += follow_flag;
                form += subject;
                form += details;



                amodal.setTitleText("New Log");
                amodal.setBodyHtml(form);
                amodal.setSize('L')
                amodal.setFooterHtml(`<button onclick="crm.saveNewLog()" class="btn btn-success">SAVE</button>`)
                amodal.show()

                $("#email").val('none')
                $('#address').val('none')

                // load city
                let cpay = {
                    module: 'geo',
                    data: {
                        part: 'city',
                        key: '*'
                    }
                }
                let cot = `<option selected disabled value="0">SELECT CITY</option>`
                let cities = api.call('VIEW', cpay, '/adapi/')
                if (anton.IsRequest(cities)) {
                    let cts = cities['message'];
                    for (let i = 0; i < cts.length; i++) {
                        let city = cts[i];
                        cot += `<option value="${city['pk']}">${city['name']}</option>`

                    }
                } else {
                    kasa.response(cities)
                }

                $('#city').html(cot)
                let follow = fom.date('follow_up_date', '', true);
                $('#f_date').html(follow)

            } else {
                kasa.response(positions)
            }
        } else {
            kasa.response(sectors)
        }
        // form += fom.select('section',"")
        // Swal.fire({
        //   html:
        //     '<div style="text-align: left !important" class="w-100">' +
        //       '<label for="sector">SECTOR</label>' +
        //       '<select id="sector" class="form-control mb-2 rounded-0">' +
        //       '<option value="Accounting">Accounting</option>\n' +
        //       '  <option value="Agriculture">Agriculture</option>\n' +
        //       '  <option value="Arts">Arts</option>\n' +
        //       '  <option value="Construction">Construction</option>\n' +
        //       '  <option value="Education">Education</option>\n' +
        //       '  <option value="Engineering">Engineering</option>\n' +
        //       '  <option value="Finance">Finance</option>\n' +
        //       '  <option value="Healthcare">Healthcare</option>\n' +
        //       '  <option value="Information Technology">Information Technology</option>\n' +
        //       '  <option value="Legal">Legal</option>\n' +
        //       '  <option value="Manufacturing">Manufacturing</option>\n' +
        //       '  <option value="Marketing">Marketing</option>\n' +
        //       '  <option value="Media">Media</option>\n' +
        //       '  <option value="Non-profit">Non-profit</option>\n' +
        //       '  <option value="Retail">Retail</option>\n' +
        //       '  <option value="Sales">Sales</option>\n' +
        //       '  <option value="Science">Science</option>\n' +
        //       '  <option value="Social Services">Social Services</option>\n' +
        //       '  <option value="Transportation">Transportation</option>' +
        //       '</select>' +
        //       '<label for="company">COMPANY NAME</label><input id="company" class="mb-2 form-control rounded-0"> <hr>' +
        //       '<label for="name">CONTACT PERSON</label><input id="name" class="form-control rounded-0 mb-2">' +
        //       '<label for="position">POSITION</label><select name="" id="position" class="form-control rounded-0 mb-2">' +
        //       '<option value="CEO">CEO</option>\n' +
        //       '  <option value="COO">COO (Chief Operating Officer)</option>\n' +
        //       '  <option value="CFO">CFO (Chief Financial Officer)</option>\n' +
        //       '  <option value="HR Manager">HR Manager</option>\n' +
        //       '  <option value="Operations Manager">Operations Manager</option>' +
        //       '<option value="Tranport Manager">Transport Manager</option>' +
        //       '<option value="Receptionist">Receptionist</option><option value="manager">Manager</option>' +
        //       '<option value="Others">Others</option>' +
        //       '</select>' +
        //     '<label for="phone">PHONE</label><input type="tel" id="phone" class="form-control rounded-0 mb-2" placeholder="Phone Number">' +
        //       '<label for="email">EMAIL ADDRESS</label><input id="email" value="none" type="email" class="form-control rounded-0 mb-2"><hr>' +
        //       '<label for="subject">SUBJECT</label><input id="subject" class="form-control rounded-0 mb-2">' +
        //     '<label for="flag">FLAG</label><select id="flag" class="form-control rounded-0 mb-2">' +
        //     '<option value="" disabled selected>Select an option</option>' +
        //     '<option value="success">SUCCESS</option>' +
        //     '<option value="uncreachable">UNREACHABLE</option>' +
        //     '</select>' +
        //     '<label for="description">DETAILS</label><textarea id="description" rows="5" class="form-control rounded-0 mb-2" placeholder="Details"></textarea></div>',
        //   focusConfirm: false,
        //   showCancelButton: true,
        //   confirmButtonText: 'Save',
        //   cancelButtonText: 'Cancel',
        //   preConfirm: () => {
        //     const name = document.getElementById('name').value;
        //     const subject = document.getElementById('subject').value;
        //     const flag = document.getElementById('flag').value;
        //     const phone = document.getElementById('phone').value;
        //     const description = document.getElementById('description').value;
        //     let sector = document.getElementById('sector').value;
        //     let email = document.getElementById('email').value;
        //     let position = document.getElementById('position').value;
        //     let company = document.getElementById('company').value;
        //
        //     if (
        //       !name ||
        //       !subject ||
        //       !phone ||
        //       flag === '' ||
        //       !description || !sector || !email || !position || !company
        //     ) {
        //       Swal.showValidationMessage('Please fill in all fields');
        //     }
        //
        //     // Return an object with the values of the input fields
        //     let x = {
        //       name: name,
        //       subject: subject,
        //       phone: phone,
        //       flag: flag,
        //       description: description,sector:sector,email:email,position:position,company:company
        //     };
        //
        //     return x;
        //
        //   },
        // }).then((result) => {
        //   if (result.isConfirmed) {
        //     let vals = result.value
        //     let data = {
        //         name:vals.name,
        //         subject:vals.subject,
        //         phone:vals.phone,
        //         flag:vals.flag,
        //         description:vals.description,
        //         mypk:$('#mypk').val(),
        //         company:vals.company,
        //         position:vals.position,
        //         email:vals.email,
        //         sector:vals.sector
        //     };
        //
        //     let payload = {
        //         'module':'log',
        //         data:data
        //     };
        //
        //     console.table(payload);
        //
        //     let lg = api.call("PUT",payload,'/crm/api/');
        //     location.reload()
        //     kasa.info(lg['message'])
        //
        //   }
        // });

    }

    getLog(pk) {
        let payload = {
            module: 'log',
            data: {
                pk: pk
            }
        }
        return api.call('VIEW', payload, '/crm/api/');
    }

    editLog(pk) {
        let response = this.getLog(pk);
        if (anton.IsRequest(response)) {
            let msg = response['message'];
            let log = msg[0];
            console.table(log)
            let sector_pk = log['sector']['pk'];
            let city_pk = log['city']['pk'];
            let suburb_pk = log['suburb']['pk'];
            let position_pk = log['position']['pk'];
            let form = '';
            let sectors = this.getSector('*');
            if (anton.IsRequest(sectors)) {
                let sec_options = ``
                let secs = sectors['message'];
                let sel_option = ``
                for (let sc = 0; sc < secs.length; sc++) {
                    let sec = secs[sc];
                    if (sec['pk'] == sector_pk) {
                        console.log(`${sec['name']} selected`)
                        // append  to sec_options
                        sec_options += `<option value="${sec['pk']}" selected>${sec['name']}</option>`
                        sel_option = `<option value="${sec['pk']}" selected>${sec['name']}</option>`
                    } else {
                        sec_options += `<option value="${sec['pk']}" >${sec['name']}</option>`
                    }
                }

                let positions = this.getPosition('*');
                if (anton.IsRequest(positions)) {
                    let posts = positions['message'];
                    let post_options = ``;
                    let sel_position = ``
                    for (let po = 0; po < posts.length; po++) {
                        let post = posts[po];
                        if (post['pk'] == position_pk) {
                            console.log(`${post['name']} selected`)
                            post_options += `<option value="${post['pk']}" selected>${post['name']}</option>`
                            sel_position = `<option value="${post['pk']}" selected>${post['name']}</option>`
                        } else {
                            post_options += `<option value="${post['pk']}">${post['name']}</option>`
                        }
                    }

                    // Build form sections
                    let sector = fom.select('sector', sec_options, '', true);
                    let comp_name = fom.input('text', 'company_name', '', true);
                    let secomp = `<div class="row">
                        <div class="col-sm-6">${sector}</div>
                        <div class="col-sm-6">${comp_name}</div>
                    </div>`;

                    let cpay = {
                        module: 'geo',
                        data: {
                            part: 'city',
                            key: '*'
                        }
                    }
                    let city_options = ``

                    let city_reponse = api.call('VIEW', cpay, '/adapi/');
                    // console.table(city_reponse)
                    if (anton.IsRequest(city_reponse)) {
                        let city = city_reponse['message'];

                        for (let c = 0; c < city.length; c++) {
                            let cty = city[c];

                            if (cty['pk'] == city_pk) {
                                console.log(`${cty['name']} selected`)
                                city_options += `<option value="${cty['pk']}" selected>${cty['name']}</option>`
                            } else {
                                city_options += `<option value="${cty['pk']}">${cty['name']}</option>`
                            }

                        }
                    } else {
                        kasa.response(city_reponse)
                        return;
                    }

                    let city = `<label class="text-info" for="city">CITY</label>
                        <select class="form-control rounded-0" id="city" onchange="crm.loadSuburbForLog()">${city_options}</select>`
                    let area = fom.select('suburb', '', '', true)

                    let region = `<div class="row"> 
                        <div class="col-sm-6">${city}</div>
                        <div class="col-sm-6">${area}</div>
                    </div>`

                    let cont_per = fom.input('text', 'contact_person', '', true);
                    let pos = fom.select('position', post_options, '', true);
                    let phone = fom.text('phone', '', true, 10);
                    let email = fom.email('email', '', true);
                    let contact = `
                        <div class="row">
                            <div class="col-sm-6">${cont_per}</div>
                            <div class="col-sm-6">${pos}</div>
                        </div>
                        <div class="row">
                            <div class="col-sm-6">${phone}</div>
                            <div class="col-sm-6">${email}</div>
                        </div>
                        <hr>
                    `

                    let flag = `<label class="text-info" for="flag">FLAG </label>
                        <select id="flag" onchange="followUpCheck()" name="flag" class="form-control mb-2 rounded-0">
                            <option value="0" selected disabled>Select Flag</option>
                            <option value="success">Reachable</option>
                            <option value="unreachable">Unreachable</option>
                        </select>`;
                    let flag_option = ``
                    if (log['flag'] == 'success') {
                        flag_option = `<option value="success" selected>Reachable</option>
                        <option value="unreachable">Unreachable</option>`
                    } else {
                        flag_option = `<option value="unreachable" selected>Unreachable</option>
                        <option value="success">Reachable</option>
                        `
                    }
                    let f_date = `<div id="f_date"></div>`

                    let ff = `
                        <div class="row">
                            <div class="col-sm-6">${flag}</div>
                            <div class="col-sm-6">${f_date}</div>
                        </div><hr>
                    `

                    let sub_options = `
                        <option value="Car Sales">Car Sales</option>
                        <option value="Spare Parts">Spare Parts</option>
                        <option value="Servicing">Servicing</option>
                        <option value="Other">Others</option>
                    `

                    // Assemble the complete form
                    form += secomp;
                    form += contact;
                    form += region;
                    form += fom.textarea('address', 3, true);
                    form += ff;
                    form += fom.select('subject', sub_options, '', true);
                    form += fom.textarea('details', 5, true);

                    // Display the form
                    amodal.setTitleText("Edit Log");
                    amodal.setBodyHtml(form);
                    amodal.setSize('L')
                    amodal.setFooterHtml(`<button onclick="crm.saveEditLog('${pk}')" class="btn btn-success">SAVE</button>`)
                    amodal.show()

                    // Populate form with existing values
                    $("#email").val(log['email']);
                    $('#address').val(log['address']);
                    $('#sector').val(log['sector']);
                    $('#company_name').val(log['company']);
                    $('#contact_person').val(log['customer']);
                    $('#position').val(log['position']);
                    $('#phone').val(log['phone']);
                    $('#flag').val(log['flag']);
                    $('#subject').val(log['subject']);
                    $('#details').val(log['description']);
                    $('#sector').prepend(sec_options)
                    $('#position').prepend(sel_position)
                    $('#flag').html(flag_option)


                    // Load city data
                    this.loadSuburbForLog();

                } else {
                    kasa.response(positions);
                    return;
                }
            } else {
                kasa.response(sectors);
                return;
            }
        } else {
            kasa.response(response);
        }
    }

    saveEditLog(pk) {
        let fields = ['sector', 'company_name', 'city', 'suburb', 'address', 'flag', 'subject', 'details', 'mypk', 'position', 'phone', 'email', 'contact_person'];
        if (anton.validateInputs(fields)) {
            let inputs = anton.Inputs(fields);
            inputs['email'] = $('#email').val()
            inputs['pk'] = pk
            let payload = {
                module: 'log',
                data: inputs
            }
            let save_log = api.call('PATCH', payload, '/crm/api/');
            console.table(save_log)
            if (anton.IsRequest(save_log)) {
                kasa.confirm(save_log['message'], 1, 'here')
            } else {
                kasa.response(save_log)
            }
        } else {
            kasa.error("Invalid Form")
        }
    }

    newUser() {
        // Create an array of options for the select input
        let users = user.allUsers();
        if (users['status_code'] === 200) {
            let msg = users['message'];
            let opt = {}
            for (let m = 0; m < msg.length; m++) {
                let tm = msg[m]
                opt[tm['pk']] = `${tm['fullname']} - ${tm['username']}`
            }

            console.table(opt)

            // Use SweetAlert 2 to create a modal with a select input
            Swal.fire({
                title: 'SELECT USER',
                input: 'select',
                inputOptions: opt,
                inputPlaceholder: 'Select an option',
                showCancelButton: true,
                cancelButtonText: 'Cancel',
                confirmButtonText: 'OK',
                inputValidator: (value) => {
                    // Validate the selected option (optional)
                    if (!value) {
                        return 'You must select an option!';
                    }
                },
            }).then((result) => {
                if (result.isConfirmed) {
                    const selectedOption = result.value;
                    // Do something with the selected option
                    // console.log(`You selected: ${selectedOption}`);
                    let crmpayload = {
                        module: 'add_user',
                        data: {
                            user: selectedOption
                        }
                    };
                    let crmUsAdd = api.call('PUT', crmpayload, '/crm/api/');
                    // console.table(crmUsAdd)
                    kasa.confirm(`${crmUsAdd['message']}`, 1, '/crm/users/')
                }
            });
        }
        const options = ['Option 1', 'Option 2', 'Option 3'];



    }

    generateReports() {
        loader.show();
        let payload = {
            module: 'generate_log_report',
            data: {}
        };

        kasa.confirm(
            api.call(
                'VIEW',
                payload,
                '/crm/api/')['message'],
            1,
            'here'
        )

        loader.hide()
    }

    uploadCsvScreen() {
        let all_users = user.allUsers(false)
        if (anton.IsRequest(all_users)) {
            let users = all_users['message'];
            let us_option = ``
            for (let index = 0; index < users.length; index++) {
                let user = users[index];
                us_option += `<option value="${user['pk']}">${user['fullname']}</option>`;
            }

            let html = `
            <a href="/static/general/crm-logs-reports/crm_upload_template.csv">Download Template</a><br>
            <select name="" id="upload_owner" class="form-control rounded-0 mb-2">${us_option}</select>
            <label for="csv-file">Select CSV FILE</label>
            <input type="file" accept="text/csv" id="csv-file" class="form-control rounded-0 mb-2" >
            <button onclick="crm.uploadInCsv()" class="btn btn-success">PROCESS</button>`;
            amodal.setBodyHtml(html)
            amodal.setTitleText("UPLOAD LOGS")
            amodal.show()
        } else {
            kasa.response(all_users)
        }

    }
    uploadInCsv() {

        const file = document.getElementById('csv-file').files[0]; // Replace 'csvFileInput' with the actual ID of your file input field

        if (file) {
            const reader = new FileReader();

            reader.onload = function (e) {
                const csvData = e.target.result;
                const rows = csvData.split('\n');
                let recs = 0;
                // Loop through each row starting from the first row
                let date;
                for (let i = 1; i < rows.length; i++) {
                    const rowData = rows[i].split(',');

                    // Now you can access values using array index rowData[index]
                    console.log(rowData);
                    let sec, comp, person, position, phone, email, subject, flag, detail;
                    sec = rowData[0];
                    comp = rowData[1];
                    person = rowData[2];
                    position = rowData[3];
                    phone = rowData[4];
                    email = rowData[5];
                    subject = rowData[6];
                    flag = rowData[7];
                    date = rowData[9].replace(/\r/g, '');
                    detail = rowData.slice(8).join(', ');

                    console.log("DATE")
                    console.log(date)
                    console.log("DATE")
                    let [month, day, year] = date.split('/');
                    let formattedDate = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
                    console.log(detail)


                    if (rowData.length > 8) {
                        // prepare for api to send
                        recs += 1;
                        let data = {
                            source: 'upload',
                            name: person,
                            subject: subject,
                            phone: phone,
                            flag: 'success',
                            details: detail,
                            mypk: $('#upload_owner').val(),
                            company_name: comp,
                            position: position,
                            email: email,
                            sector: sec,
                            date: formattedDate
                        };

                        let payload = {
                            'module': 'log',
                            data: data
                        };

                        console.table(payload);

                        let lg = api.call("PUT", payload, '/crm/api/');
                        console.table(lg)

                    }
                }

                kasa.confirm(`${recs} record(s) loged`, 1, 'here')
            };

            reader.readAsText(file);
        }


    }

    newSectorScreen() {
        let html = `
            <div class="mb-3">
                <label for="sector" class="form-label fw-bold text-primary">
                    <i class="fa fa-layer-group me-1"></i> Enter New Sector
                </label>
                <input 
                    type="text" 
                    id="sector" 
                    class="form-control rounded-3 shadow-sm"
                    placeholder="e.g. Finance, Retail, Technology"
                    autocomplete="off"
                />
            </div>
        `;
        amodal.setTitleText("Creating Sector");
        amodal.setBodyHtml(html);
        amodal.setFooterHtml(`<button onclick="crm.saveNewSector()" class="btn btn-success">SAVE</button>`)
        amodal.show()
    }

    newPositionScreen() {
        let html = `
            <div class="mb-3">
                <label for="position" class="form-label fw-bold text-info">
                    <i class="fa fa-briefcase me-1"></i> Enter New Position
                </label>
                <input 
                    type="text" 
                    id="position" 
                    class="form-control rounded-3 shadow-sm"
                    placeholder="e.g. Manager, Analyst, Developer"
                    autocomplete="off"
                />
            </div>
        `;
        amodal.setTitleText("Creating Position");
        amodal.setBodyHtml(html);
        amodal.setFooterHtml(`<button onclick="crm.saveNewPosition()" class="btn btn-success">SAVE</button>`)
        amodal.show()
    }

    saveNewSector() {
        let fields = ['mypk', 'sector'];
        if (anton.validateInputs(fields)) {
            let payload = {
                module: 'sector',
                data: anton.Inputs(fields)
            }
            kasa.confirm(api.call('PUT', payload, '/crm/api/')['message'], 0, 'here')
            loadSectors()
            amodal.hide()
        } else {
            kasa.error("Invalid Form")
        }


    }

    saveNewPosition() {
        let fields = ['mypk', 'position'];
        if (anton.validateInputs(fields)) {
            let payload = {
                module: 'position',
                data: anton.Inputs(fields)
            }
            kasa.confirm(api.call('PUT', payload, '/crm/api/')['message'], 0, 'here')
            loadPositions()
            amodal.hide()
        } else {
            kasa.error("Invalid Form")
        }


    }

    getSector(s) {
        let payload = {
            module: 'sector',
            data: {
                key: s
            }
        }

        return api.call('VIEW', payload, '/crm/api/')
    }

    getPosition(s) {
        let payload = {
            module: 'position',
            data: {
                key: s
            }
        }

        return api.call('VIEW', payload, '/crm/api/')
    }

    saveNewLog() {
        let fields = ['sector', 'company_name', 'contact_person', 'position', 'phone', 'subject', 'flag', 'details', 'mypk', 'city', 'suburb', 'address'];
        if (anton.validateInputs(fields)) {
            let inputs = anton.Inputs(fields);
            inputs['email'] = $('#email').val()
            let email = inputs['email'];

            let errors = 0;
            let error_message = '';
            // validate dates
            let f_date = $('#follow_up_date').val()

            if (email.includes('/')) {
                errors++;
                error_message = 'Invalid Email Address';
            }

            // validate phone
            let phone = $('#phone').val().replace(/\s+/g, '')
            if (phone.trim().length !== 10) {
                errors++;
                error_message = 'Invalid Phone Number';
            }


            if (errors === 0) {
                let payload = {
                    module: 'log',
                    data: inputs
                };
                let save_log = api.call('PUT', payload, '/crm/api/');
                if (anton.IsRequest(save_log)) {


                    if (f_date.length > 0) {
                        // save follow up
                        let log = save_log['message'];
                        let follow_load = {
                            module: 'follow_up',
                            data: {
                                log: log,
                                mypk: $('#mypk').val(),
                                follow_date: $('#follow_up_date').val()
                            }
                        };

                        let save_follow = api.call('PUT', follow_load, '/crm/api/');
                        if (anton.IsRequest(save_follow)) {
                            kasa.confirm("Log Saved with follow up and reminder..", 1, 'here')
                        } else {
                            kasa.response(save_follow);
                        }
                    } else {
                        kasa.confirm("Log Saved..", 1, 'here')
                    }

                } else {
                    kasa.response(save_log)
                }
            } else {
                kasa.error(error_message)
            }

        } else {
            kasa.error("Invalid Form")
        }
    }

    PreviewContacts(val) {
        let payload = {
            module: 'contacts',
            data: {
                type: val
            }
        };

        // let unknown_dom = ``;
        // let email_dom = `<table class="table table-responsive datatable">
        //         <thead>
        //             <tr>
        //                 <th>First Name</th><th>Last Name</th><th>Address</th><th>Source</th>
        //             </tr>
        //         </thead>
        //         <tbody id="emailBody">

        //         </tbody>
        //     </table>`;
        // let mobile_dom = `<table class="table table-responsive datatable">
        //         <thead>
        //             <tr>
        //                 <th>First Name</th><th>Last Name</th><th>Mobile</th><th>Source</th>
        //             </tr>
        //         </thead>
        //         <tbody id="emailBody">

        //         </tbody>
        //     </table>`;
        // let cont = $('#container');
        // if(val === 'email'){
        //     cont.html(email_dom)
        // } else if (val === 'sms'){
        //     cont.html(mobile_dom)
        // } else {
        //     cont.html(unknown_dom)
        // }

        // send payload
        loader.show()
        api.v2('VIEW', payload, '/crm/api/').then(response => {
            if (anton.IsRequest(response)) {
                let contacts = response['message'];
                let tr = "";
                contacts.map(contact => {
                    console.table(contact)
                    tr += `
                        <tr>
                            <td>${contact['first_name']} ${contact['last_name']}</td>
                            <td>${contact['contact']}</td>
                             <td>${contact['source']}</td>
                             <td>${contact['sector']}</td>
                        </tr>
                    `
                })

                $('#contacts_body').html(tr)
                loader.hide()

            } else {
                kasa.response(response)
                loader.hide()
            }
        }).catch(error => { kasa.info(error) })



    }

    previewCampaignEmailTemplate() {
        let temp = $('#email_template');
        amodal.setBodyHtml(temp.val());
        amodal.setTitleText("Campaign Email Template");
        amodal.setSize('L');
        amodal.show();
    }

    saveCampaign() {
        let ids = ['type', 'title', 'description'];
        let type = $('#type').val()
        if (type === 'email') {
            ids.push('em_sender')
            ids.push('subject')
            ids.push('email_template')
        }

        if (type === 'sms') {
            ids.push('sms_api')
            ids.push('sms_template')
        }

        ids.push('sector')


        if (anton.validateInputs(ids)) {
            let payload = {
                module: 'campaign',
                data: anton.Inputs(ids)
            }

            payload['data']['link'] = $('#link').val()

            console.table(payload);

            let sv = api.call('PUT', payload, '/crm/api/');
            if (anton.IsRequest(sv)) {
                kasa.confirm(sv['message'], 1, '/crm/campaigns/')
            } else {
                kasa.response(sv)
            }

            console.table(payload)
        } else {
            kasa.error("Invalid Form")
        }
    }

    PreviewCampaigns() {
        let camps = this.Campaigns('*');
        if (anton.IsRequest(camps)) {
            let cmps = camps['message'];
            let rows = ""
            console.table(camps)
            for (let x = 0; x < cmps.length; x++) {
                let row = cmps[x];
                console.table(row)
                rows += `<tr>
                            <td>${row['type']}</td><td>${row['title']}</td><td>${row['date']}</td><td>${row['is_scheduled']}</td><td>${row['heat']}</td>
                            <td><span class="badge ${row['status']['bg']}">${row['status']['text']}</span></td>
                            <td>
                                <div class="dropdown dropleft">
                                  <button class="btn btn-primary" type="button" id="dropdownMenuButton" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    <i class="fa fa-arrow-left"></i>
                                  </button>
                                  <div class="dropdown-menu" aria-labelledby="dropdownMenuButton">
                                    <!-- Title -->
                                    <h6 class="dropdown-header">Menu Title</h6>
                                    <!-- Links -->
                                    <a class="dropdown-item" href="javascript:void(0)" onclick="crm.approval_request('${row['pk']}')">Send For Approval</a>
                                    <a class="dropdown-item" href="javascript:void(0)" onclick="crm.scheduleCampaignScreen('${row['pk']}')">Schedule</a>
                                    <a class="dropdown-item" href="javascript:void(0)" onclick="crm.deleteCampaign('${row['pk']}')">Delete</a>
                                    <!-- Divider -->
                                    <div class="dropdown-divider"></div>
                                    <!-- Additional links or items can go here -->
                                    
                                    <a class="dropdown-item" href="javascript:void(0)" onclick="crm.prevCamp('${row['pk']}')">Preview</a>
                                    <a class="dropdown-item" href="#link4">Update Content</a>
                                  </div>
                                </div>
                            </td>
                        </tr>`
            }
            $('tbody').html(rows);
        } else {
            kasa.response(camps)
        }
    }

    Campaigns(pk) {
        let payload = {
            module: 'campaign',
            data: {
                key: pk
            }
        }

        return api.call('VIEW', payload, '/crm/api/')
    }

    scheduleCampaign(pk) {
        let ids = ['schedule_date'];
        if (anton.validateInputs(ids)) {
            let payload = {
                module: 'schedule_campaign',
                data: {
                    campaing_pk: pk
                }
            }
            payload['data']['schedule_date'] = $('#schedule_date').val()
            console.table(payload)
            let sch = api.call('PATCH', payload, '/crm/api/');
            console.table(sch)
            kasa.confirm(sch['message'], 1, 'here')
        } else {
            kasa.error("Invalid Form")
        }

    }

    unScheduleCampaign(pk) {
        let payload = {
            module: 'unschedule_campaign',
            data: {
                campaing_pk: pk
            }
        }

        kasa.confirm(api.call('PUT', payload, '/crm/api/')['message'], 1, 'here')
    }

    async sendCampaign(pk) {
        let payload = {
            module: 'send_campaign',
            data: {
                campaing_pk: pk
            }
        }

        loader.show()
        await api.v2('PATCH', payload, '/crm/api/').then(response => {
            kasa.html(response.message)
            loader.hide()
        }).catch(error => { kasa.error(error); loader.hide() })
    }

    extendFollowUpScreen(pk) {
        amodal.setTitleText("Extending Follow Up")
        amodal.setBodyHtml(`
            <p class="text-info">This action will create a new log as of today and adjust reminder date</p>
            <input type="hidden" readonly class="form-control rounded-0 mb-2" value="${pk}" id="f_pk">
            <input type="date" class="form-control rounded-0 mb-2" id="date" >
            <textarea placeholder="reason for extension?" name="" id="new_reason" class="form-control rounded-0 mb-2" cols="30" rows="10"></textarea>
        `)
        amodal.setFooterHtml(`<button onclick="crm.extendFollowUp()" class="btn btn-success my-2">Extend</button>`)
        amodal.show()
    }
    extendFollowUp() {
        let ids = ['date', 'new_reason', 'f_pk', 'mypk']

        if (anton.validateInputs(ids)) {
            let payload = {
                module: 'follow_up',
                data: anton.Inputs(ids)
            }


            let patch = api.call('PATCH', payload, '/crm/api/');
            kasa.confirm(patch['message'], 1, 'here')
        } else {
            kasa.error("Invalid Field")
        }

    }

    closeFollowUp(pk) {
        let payload = {
            module: 'close_follow_up',
            data: {
                pk: pk
            }
        }

        let close = api.call('PATCH', payload, '/crm/api/')
        kasa.confirm(close['message'], 1, 'here')
    }

    DownloadMyData() {
        let payload = {
            module: 'log',
            data: {
                user: $('#owner').val(),
                doc: 'excel',
                start_date: today,
                end_date: today,
                sector: '*'
            }
        }

        let dl = api.call('VIEW', payload, '/crm/api/')
        if (anton.IsRequest(dl)) {
            kasa.html(`<a href="/${dl['message']}">DOWNLOAD</a>`)
        } else {
            kasa.response(dl)
        }
    }

    loadSuburbForLog() {
        let key = $('#city').val()
        console.log(key)
        // load city
        let cpay = {
            module: 'geo',
            data: {
                part: 'city',
                key: key
            }
        }
        let cot = ``
        let cities = api.call('VIEW', cpay, '/adapi/')
        if (anton.IsRequest(cities)) {
            console.table(cities)
            let cts = cities['message'][0]['subs'];
            for (let i = 0; i < cts.length; i++) {
                let city = cts[i];
                cot += `<option value="${city['pk']}">${city['name']}</option>`

            }
            $('#suburb').html(cot);
        } else {
            kasa.response(cities)
        }

    }

    bandUser(pk) {
        if (confirm(`Are You Sure? ${pk}`)) {
            let payload = {
                module: 'band_user',
                data: {
                    pk: pk
                }
            }

            kasa.confirm(api.call('PATCH', payload, '/crm/api/')['message'], 1, 'here')
        } else {
            kasa.info("Operation Canceled")
        }

    }

    createDeal(log_pk) {
        let assets = cmms_sales.getAssetModel('*')
        if (anton.IsRequest(assets)) {
            let ass = assets.message;
            let car_opt = ""
            for (let i = 0; i < ass.length; i++) {
                let asset = ass[i];
                let car = asset['car'];
                let model_name = asset['model_name'];
                let year = asset['year'];
                let manufacturer = car['manufacturer'];
                let car_name = car['name'];
                let pk = asset['pk'];

                car_opt += `
                <option value="${pk}">${car_name}  ${model_name} (${year})</option>
                `

            }

            let f = fom.select('interest_in', car_opt, '', true);
            f += fom.textarea('note', 5, true)

            amodal.setTitleText("Open Deal")
            amodal.setBodyHtml(f)
            amodal.setFooterHtml(`<button onclick="crm.saveDeal('${log_pk}')" class="btn btn-success w-100">CREATE</button>`)
            $('#note').attr('placeholder', "Any Requirement")
            amodal.show()


        } else {
            kasa.error(assets)
        }

    }

    saveDeal(log_pk) {
        let ids = ['interest_in', 'note'];
        if (anton.validateInputs(ids)) {
            let payload = {
                module: 'deal_from_log',
                data: {
                    asset: $('#interest_in').val(),
                    log: log_pk,
                    note: $('#note').val(),
                    mypk: $('#mypk').val(),
                }
            }

            console.table(payload)

            let generate = api.call('PUT', payload, '/crm/api/');
            if (anton.IsRequest(generate)) {
                let message = generate.message;
                location.href = `/cmms/sales/deals/${message}/`
            } else {
                kasa.error(generate)
            }
        } else {
            kasa.error("Asset Not Selected")
        }
    }

    prevCamp(pk) {
        let campaign = this.Campaigns(pk);
        if (anton.IsRequest(campaign)) {
            let res = campaign.message[0];
            amodal.setTitleText(res['title'])
            amodal.setBodyHtml(res['message'])
            amodal.setSize('L')
            amodal.setFooterHtml(`<button onclick="crm.approval_request('${pk}')" class="btn btn-success w-100">SEEK APPROVAL</button>`)
            amodal.show()

        } else {
            kasa.response(campaign)
        }
    }

    approval_request(pk) {
        let form = "";
        form += fom.text('approvers', 'Email address or numbers of people ro approve separated by comma (,)', true, 10000)
        amodal.setTitleText("Approve")
        amodal.setBodyHtml(form)

        amodal.setFooterHtml(`<button class="btn btn-success" id="send_approve_campaign_request">Approve</button>`)
        $('#send_approve_campaign_request').click(async function () {
            loader.show()
            let ids = ['mypk', 'approvers']
            if (anton.validateInputs(ids)) {
                let payload = {
                    module: 'request_campaing_approval',
                    data: {
                        key: pk
                    }
                }
                payload['data']['approvers'] = $('#approvers').val()
                console.table(payload)
                await api.v2('PATCH', payload, '/crm/api/').then(response => {
                    kasa.confirm(response.message, 1, 'here')
                }).catch(err => {
                    kasa.error(err.message)
                })

            } else {
                kasa.error("Invalid Form")
                loader.hide()
            }
        })



    }

    deleteCampaign(pk) {
        let payload = {
            module: 'campaign',
            data: {
                pk: pk
            }
        }

        kasa.confirm(api.call('DELETE', payload, '/crm/api/')['message'], 1, 'here')
    }

    scheduleCampaignScreen(pk) {
        let form = fom.date_local('schedule_date', 'date time when message should go', true);
        amodal.setTitleText("Schedule Campaign")
        amodal.setBodyHtml(form)
        amodal.setFooterHtml(`<button onclick="crm.scheduleCampaign('${pk}')" class="btn btn-success w-100">SCHEDULE</button>`)
        amodal.show()
    }
}

const crm = new Crm()