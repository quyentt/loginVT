/*----------------------------------------------
--Author: nnthuong
--Phone: 01692602793
--Date of created: 17/05/2018
--Input: 
--Output:
--API URL: SMS_DangKyDichVu
--Note:
--Updated by:
--Date of updated:
----------------------------------------------*/
function DangKyDichVu() { };
DangKyDichVu.prototype = {
    valid_DKDV: [],
    html_DKDV: {},
    input_DKDV: {},
    dt_DT_DDKDV: '',
    dt_DT_CDKDV: '',

    init: function () {
        var me = this;
        /*------------------------------------------
		--Discription: Initial system
		-------------------------------------------*/
        edu.system.page_load();
        /*------------------------------------------
		--Discription: 1. config DangKyDichVu
		-------------------------------------------*/
        me.html_DKDV = {
            table_id: "tbldata_DKDV",
            prefix_id: "chkSelect_DKDV",
            regexp: /chkSelect_DKDV/g,
            chkOne: "chkSelectOne_DKDV",
            btn_edit: "btnEditRole_DKDV",
            btn_save_id: "btnSave",
            btn_save_tl: "Lưu",
        };
        me.input_DKDV = {
            strTinhTrang_Id: "",
            strSMS_DoiTuong_Id: "",
            strNguoiThucHien_Id: "",
            strId: "",

            strTinhTrang_Id_Search: "",
            strSMS_DoiTuong_Id_Search: "",
            strNguoiThucHien_Id_Search: "",
            strTuKhoa_Search: "",
            pageIndex_Search: "",
            pageSize_Search: "",
        };
        me.valid_DKDV = [
			{ "MA": me.input_DKDV.strTinhTrang_Id, "THONGTIN1": "1" },
			{ "MA": me.input_DKDV.strSMS_DoiTuong_Id, "THONGTIN1": "1" },
			//1-empty, 2-float, 3-int, 4-date, seperated by "#" character...
        ];
        /*------------------------------------------
		--Discription: 2. config Doi tuong da dang ky dich vu
		-------------------------------------------*/
        me.html_DT_DDKDV = {
            table_id: "tbldata_DT_DDKDV",
        };
        me.input_DT_DDKDV = {
            strTuKhoa_Search: "txtSearch_DT",
        };
        /*------------------------------------------
		--Discription: 3. config Doi tuong chua dang ky dich vu
		-------------------------------------------*/
        me.html_DT_CDKDV = {
            table_id: "tbldata_DT_CDKDV",
            prefix_id: "chkSelect_CDKDV",
            regexp: /chkSelect_CDKDV/g,
            chkOne: "chkSelectOne_CDKDV",
        };
        me.input_DT_CDKDV = {
            strTuKhoa_Search: "txtSearch_DT",
        };
        /*------------------------------------------
		--Discription: Initial local
		-------------------------------------------*/
        me.getList_DT_DDKDV();
        $(document).delegate('a[href="#tab_2"]', 'click', function () {
            //Load 1 lan khi click ao tab
            if (me.dt_DT_CDKDV.length == 0) {
                me.getList_DT_CDKDV();
            }
        });
        /*------------------------------------------
		--Discription: Action_main DangKyDichVu
		-------------------------------------------*/
        
        /*------------------------------------------
		--Discription: Action - DangKyDichVu
		-------------------------------------------*/
        $("#tbldata_DT_DDKDV").delegate(".btnDungHoatDong", "click", function () {
            var id = this.id;
            var strDoiTuong_Id = edu.util.cutPrefixId(/dunghoatdong_/g, id);
            var strSMS_DangKyDichVu_Id = $(this).attr('id_dkdv');

            if (edu.util.checkValue(strDoiTuong_Id) && edu.util.checkValue(strSMS_DangKyDichVu_Id)) {
                edu.system.confirm("Bạn có chắc chắn muốn dừng sử dụng dịch vụ SMS?","w");
                $("#btnYes").click(function () {
                    me.change_DKDV(strDoiTuong_Id, strSMS_DangKyDichVu_Id, 0);
                });
            }
            else {
                edu.system.alert("Chưa khởi tạo được đối tượng, vui lòng thực hiện lại!");
            }
        });
        $("#tbldata_DT_DDKDV").delegate(".btnKichHoat", "click", function () {
            var id = this.id;
            var strDoiTuong_Id = edu.util.cutPrefixId(/kichhoat_/g, id);
            var strSMS_DangKyDichVu_Id = $(this).attr('id_dkdv');
           
            if (edu.util.checkValue(strDoiTuong_Id) && edu.util.checkValue(strSMS_DangKyDichVu_Id)) {
                edu.system.confirm("Bạn có muốn kích hoạt dịch vụ SMS?");
                $("#btnYes").click(function () {
                    me.change_DKDV(strDoiTuong_Id, strSMS_DangKyDichVu_Id, 1);
                });
            }
            else {
                edu.system.alert("Chưa khởi tạo được đối tượng, vui lòng thực hiện lại!");
            }
        });
        $("#tbldata_DT_DDKDV").delegate(".btnLichSu", "click", function () {
            var id = this.id;
            var selected_id = edu.util.cutPrefixId(/lichsu_/g, id);
            edu.system.alert("Chức năng chưa kích hoạt!");
        });
        /*------------------------------------------
		--Discription: Action - ChuaDangKyDichVu
		-------------------------------------------*/
        $("#tbldata_DT_CDKDV").delegate(".btnDangKy", "click", function () {
            var id = this.id;
            var strDoiTuong_Id = edu.util.cutPrefixId(/dangky_/g, id);
            if (edu.util.checkValue(strDoiTuong_Id)) {
                edu.system.confirm("Bạn có chắc chắn muốn đăng ký?");
                $("#btnYes").click(function () {
                    me.save_DKDV(strDoiTuong_Id, 1);
                });
            }
            else {
                edu.system.alert("Chưa khởi tạo được đối tượng, vui lòng thực hiện lại!");
            }
        });
        $("[id$=chkSelectAll_CDKDV]").on("click", function () {
            edu.util.checkedAll_BgRow(this, me.html_DT_CDKDV);
        });
        $(document).delegate("." + me.html_DT_CDKDV.chkOne, "click", function () {
            edu.util.checkedOne_BgRow(this, me.html_DT_CDKDV);
        });
        $("#btnDangKy_All").click(function () {//k vươt qua 100 ids cho mot lan luu
            var arrDoiTuong_Id = edu.util.findCheckedIds(me.html_DT_CDKDV);
            if (edu.util.checkValue(arrDoiTuong_Id)) {
                edu.system.confirm("Bạn có chắc chắn muốn đăng ký cho các đối tượng?");
                $("#btnYes").click(function () {
                    me.save_DKDV(arrDoiTuong_Id, 1);
                });
            }
            else {
                edu.system.alert("Vui lòng chọn dữ liệu cần đăng ký!");
            }
        });
        /*------------------------------------------
		--Discription: Action - DaDangKyDichVu and ChuaDangKyDichVu
		-------------------------------------------*/
        $("#btnSearch").click(function () {
            if (edu.util.checkActive_Tab("tab1")) {
                me.getList_DT_DDKDV();
            }
            else {
                me.getList_DT_CDKDV();
            }
        });
        $("#btnRefresh").click(function () {
            if (edu.util.checkActive_Tab("tab1")) {
                me.getList_DT_DDKDV();
            }
            else {
                me.getList_DT_CDKDV();
            }
        });
        
    },
    /*------------------------------------------
	--Discription: Hàm chung DangKyDichVu
	-------------------------------------------*/
    popup: function () {
        $("#btnNotifyModal").remove();
        $("#myModalInput").modal("show");
    },
    rewrite: function () {
        //reset id
        var me = this;
        me.input_DKDV.strId = "";
        edu.util.createModal(me.html_DKDV);
        //
        var arrId = ["txtHoTen"];
        edu.util.resetValByArrId(arrId);
    },
    /*------------------------------------------
	--Discription: Danh mục DangKyDichVu
	-------------------------------------------*/
    save_DKDV: function (strDoiTuong_Id, strTinhTrang) {
        var me = this;
        var obj_notify = {};
        //--Edit
        var obj_save = {
            'action': 'SMS_DangKyDichVu/ThemMoi',
            
            'strId': "",
            'strNguoiThucHien_Id': edu.system.userId,
            'strTinhTrang_Id': strTinhTrang,//strTinhTrang: 1-dang ky, 0-huy
            'strSMS_DoiTuong_Id': strDoiTuong_Id,
        };
        //default
        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    if (!edu.util.checkValue(me.input_DKDV.strId)) {
                        var obj = {
                            content: "Đăng ký dịch vụ thành công!",
                            code: "",
                        }
                        edu.system.afterComfirm(obj);
                    }
                    else {
                        var obj = {
                            content: "Đăng ký dịch vụ thành công!",
                            code: "",
                        }
                        edu.system.afterComfirm(obj);
                    }
                    me.getList_DT_CDKDV();
                }
                else {
                    edu.system.alert("Lỗi: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("Lỗi (er): " + JSON.stringify(er), "w");
            },
            type: "POST",
            action: obj_save.action,
            
            contentType: true,
            data: obj_save,
            fakedb: [
            ]
        }, false, false, false, null);
    },
    change_DKDV: function (strDoiTuong_Id, strSMS_DangKyDichVu_Id, strTinhTrang) {
        var me = this;
        var obj_notify = {};
        //--Edit
        var obj_save = {
            'action': 'SMS_DangKyDichVu/ThemMoi',
            
            'strId': strSMS_DangKyDichVu_Id,
            'strNguoiThucHien_Id': edu.system.userId,
            'strTinhTrang_Id': strTinhTrang,//strTinhTrang: 1-dang ky, 0-huy
            'strSMS_DoiTuong_Id': strDoiTuong_Id,
        };
        //default
        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    var obj = {
                        content: "Dừng sử dụng dịch vụ thành công!",
                        code: "",
                    }
                    edu.system.afterComfirm(obj);
                    me.getList_DT_DDKDV();
                    me.getList_DT_CDKDV();
                }
                else {
                    edu.system.alert("Lỗi: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("Lỗi (er): " + JSON.stringify(er), "w");
            },
            type: "POST",
            action: obj_save.action,
            
            contentType: true,
            data: obj_save,
            fakedb: [
            ]
        }, false, false, false, null);
    },
    getList_DKDV: function () {
        var me = this;

        //--Edit
        var obj_list = {
            'action': 'SMS_DangKyDichVu/LayDanhSach',
            
            'pageIndex': edu.system.pageIndex_default,
            'pageSize': edu.system.pageSize_default,
            'strTinhTrang_Id': edu.util.getValById(me.input_DKDV.strTinhTrang_Id_Search),
            'strSMS_DoiTuong_Id': edu.util.getValById(me.input_DKDV.strSMS_DoiTuong_Id_Search),
            'strNguoiThucHien_Id': edu.util.getValById(me.input_DKDV.strNguoiThucHien_Id_Search),
            'strTuKhoa': edu.util.getValById(me.input_DKDV.strTuKhoa_Search),
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    me.dt_DKDV = data.Data;
                    me.genTable_DKDV(data.Data, data.Pager);
                }
                else {
                    edu.system.alert("Lỗi: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("Lỗi (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_list.action,
            
            contentType: true,
            data: obj_list,
            fakedb: [

            ]
        }, false, false, false, null);
    },
    getDetail_DKDV: function (strId) {
        var me = this;
        //view data --Edit
        var obj_detail = {
            'action': 'SMS_DangKyDichVu/LayChiTiet',
            
            'strId': me.input_DKDV.strId
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    var mystring = JSON.stringify(data.Data);
                    var json = $.parseJSON(mystring);
                    if (json.length > 0) {
                        me.dt_DKDV = data.Data;
                        me.viewForm_DKDV(data.Data[0]);
                    }
                    else {
                        console.log("Lỗi ");
                    }
                }
                else {
                    edu.system.alert("Lỗi: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("Lỗi (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_detail.action,
            
            contentType: true,
            data: obj_detail,
            fakedb: [
            ]
        }, false, false, false, null);
    },
    delete_DKDV: function (Ids) {
        var me = this;
        //--Edit
        var obj_delete = {
            'action': 'SMS_DangKyDichVu/Xoa',
            
            'strId': Ids,
            'strNguoiThucHien_Id': edu.system.userId,
        }
        //default
        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    edu.system.afterComfirm(me.html_DKDV);
                    me.getList_DKDV();
                }
                else {
                    edu.system.alert("Lỗi: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("Lỗi (er): " + JSON.stringify(er), "w");
            },
            type: "POST",
            action: obj_delete.action,
            
            contentType: true,
            data: obj_delete,
            fakedb: [
            ]
        }, false, false, false, null);
    },
    /*------------------------------------------
	--Discription: Danh Sach Doi Tuong, getList_DT_DDKDV - lay danh sach doi tuong da dang ky dich vu
	-------------------------------------------*/
    getList_DT_DDKDV: function () {
        var me = this;

        //--Edit
        var obj_list = {
            'action': 'SMS_DoiTuong/LayDanhSach',
            
            'pageIndex': edu.system.pageIndex_default,
            'pageSize': edu.system.pageSize_default,
            'strTinhTrang_Id': 1,//da dang ky
            'strNguoiThucHien_Id': "",
            'strTuKhoa': edu.util.getValById(me.input_DT_DDKDV.strTuKhoa_Search),
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    me.dt_DT_DDKDV = data.Data;
                    me.genTable_DT_DDKDV(data.Data, data.Pager);
                }
                else {
                    edu.system.alert("Lỗi: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("Lỗi (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_list.action,
            
            contentType: true,
            data: obj_list,
            fakedb: [

            ]
        }, false, false, false, null);
    },
    getList_DT_CDKDV: function () {
        var me = this;

        //--Edit
        var obj_list = {
            'action': 'SMS_DoiTuong/LayDanhSach',
            
            'pageIndex': edu.system.pageIndex_default,
            'pageSize': edu.system.pageSize_default,
            'strTinhTrang_Id': 0,//chua dang ky
            'strNguoiThucHien_Id': "",
            'strTuKhoa': edu.util.getValById(me.input_DT_DDKDV.strTuKhoa_Search),
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    me.dt_DT_CDKDV = data.Data;
                    me.genTable_DT_CDKDV(data.Data, data.Pager);
                }
                else {
                    edu.system.alert("Lỗi: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.system.alert("Lỗi (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_list.action,
            
            contentType: true,
            data: obj_list,
            fakedb: [

            ]
        }, false, false, false, null);
    },
    /*------------------------------------------
	--Discription: Generating html on interface DangKyDichVu
	--ULR:  Modules
	-------------------------------------------*/
    genTable_DKDV: function (data, iPager) {
        var me = this;
        var jsonForm = {
            strTable_Id: me.html_DKDV.table_id,
            aaData: data,
            bPaginate: {
                strFuntionName: "main_doc.DangKyDichVu.getList_DKDV()",
                iDataRow: iPager,
            },
            sort: true,
            colPos: {
                left: [2],
                fix: [0]
            },
            aoColumns: [
            {
                "mDataProp": "THUTU"
            }
            , {
                "mData": "Sua",
                "mRender": function (nRow, aData) {
                    return '<a title="Sửa" class="' + me.html_DKDV.btn_edit + '" id="' + aData.ID + '" href="#"><i class="fa fa-edit"></i></a>';
                }
            }
            , {
                "mRender": function (nRow, aData) {
                    return '<input type="checkbox" id="' + me.html_DKDV.prefix_id + aData.ID + '" class="' + me.html_DKDV.chkOne + '"/>';
                }
            }
            ]
        };
        edu.system.loadToTable_data(jsonForm);
        /*III. Callback*/
    },
    viewForm_DKDV: function (data) {
        var me = this;
        //call popup --Edit
        me.popup();
        //view data --Edit
        edu.util.viewValById(me.input_DKDV.strTinhTrang_Id, data.strTinhTrang_Id);
        edu.util.viewValById(me.input_DKDV.strSMS_DoiTuong_Id, data.strSMS_DoiTuong_Id);
        edu.util.viewValById(me.input_DKDV.strNguoiThucHien_Id, data.strNguoiThucHien_Id);
        edu.util.viewValById(me.input_DKDV.strId, data.strId);
    },
    /*------------------------------------------
	--Discription: Generating html on interface DoiTuong
	--ULR:  Modules
	-------------------------------------------*/
    genTable_DT_DDKDV: function (data, iPager) {
        var me = this;
        $("#tab1_total").html(iPager);
        var jsonForm = {
            strTable_Id: me.html_DT_DDKDV.table_id,
            aaData: data,
            bPaginate: {
                strFuntionName: "main_doc.DangKyDichVu.getList_DT_DDKDV()",
                iDataRow: iPager,
            },
            sort: true,
            colPos: {
                left: [2, 4, 5, 6],
                center: [1, 3, 7, 8, 9],
                fix: [0]
            },
            aoColumns: [
                {
                    "mDataProp": "MASO"
                },
                {
                    "mRender": function (nRow, aData) {
                        var strHoTen = edu.util.returnEmpty(aData.HODEM) + " " + edu.util.returnEmpty(aData.TEN);
                        return '<span>' + strHoTen + '</span>';
                    }
                },
                {
                    "mDataProp": "NGAYSINH"
                },
                {
                    "mDataProp": "TENLOPHOC"
                },
                {
                    "mDataProp": "TENNGANHHOC"
                },
                {
                    "mDataProp": "MAKHOAHOC"
                },
                {
                    "mDataProp": "TINHTRANGNGUOIHOC"
                }, {
                    "mRender": function (nRow, aData) {
                        var strSMS_DaDangKyDichVu_Id = edu.util.returnEmpty(aData.SMS_DANGKYDICHVU_ID);
                        var strTinhTrang_Id = edu.util.returnEmpty(aData.DANGSUDUNG);
                        var html = check_TrangThai_KichHoat(aData.ID, strSMS_DaDangKyDichVu_Id, strTinhTrang_Id);
                        return html;
                    }
                }, {
                    "mRender": function (nRow, aData) {
                        var strSMS_DaDangKyDichVu_Id = edu.util.returnEmpty(aData.SMS_DANGKYDICHVU_ID);
                        var strTinhTrang_Id = edu.util.returnEmpty(aData.DANGSUDUNG);
                        var html = check_TrangThai_HoatDong(aData.ID, strSMS_DaDangKyDichVu_Id, strTinhTrang_Id);
                        return html;
                    }
                }, {
                    "mRender": function (nRow, aData) {
                        var html = '';
                        html += '<span class="lang label label-default" key="">';
                        html += '<a href="#" id="lichsu_' + aData.ID + '" class="btnLichSu">';
                        html += '<i class="fa fa-eye"></i>';
                        html += '</a>';
                        html + '</span>';
                        return html;
                    }
                }
            ]
        };
        edu.system.loadToTable_data(jsonForm);

        function check_TrangThai_KichHoat(strId, strSMS_DaDangKyDichVu_Id, strTinhTrang_Id) {
            var html = '';
            if (!edu.util.checkValue(strTinhTrang_Id)) {//cho phep kich hoat lai
                html += '<a href="#" id="kichhoat_' + strId + '" id_dkdv="' + strSMS_DaDangKyDichVu_Id + '" class="btnKichHoat color-active">';
                html += '<span class="lang label label-primary" key="">';
                html += '<i class="fa fa-minus-circle"></i>';
                html += '</span>';
                html += '</a>';
            }
            else {//da kich hoat
                html += '<a href="#">';
                html += '<span class="lang label label-default" key="">';
                html += '<i class="fa fa-minus-circle"></i>';
                html += '</span>';
                html += '</a>';
            }
            return html;
        }
        function check_TrangThai_HoatDong(strId, strSMS_DaDangKyDichVu_Id, strTinhTrang_Id) {
            var html = '';
            if (edu.util.checkValue(strTinhTrang_Id)) {//cho phep dung hoat dong
                html += '<a href="#" id="dunghoatdong_' + strId + '" id_dkdv="' + strSMS_DaDangKyDichVu_Id + '" class="btnDungHoatDong">';
                html += '<span class="lang label label-primary" key="">';
                html += '<i class="fa fa-minus-circle"></i>';               
                html += '</span>';
                html += '</a>';
            }
            else {//da dung hoat dong
                html += '<a href="#">';
                html += '<span class="lang label label-default" key="">';
                html += '<i class="fa fa-minus-circle"></i>';
                html += '</span>';
                html += '</a>';
            }
            return html;
        }
        
        /*III. Callback*/
    },
    genTable_DT_CDKDV: function (data, iPager) {
        var me = this;
        $("#tab2_total").html(iPager);
        var jsonForm = {
            strTable_Id: me.html_DT_CDKDV.table_id,
            aaData: data,
            bPaginate: {
                strFuntionName: "main_doc.DangKyDichVu.getList_DT_CDKDV()",
                iDataRow: iPager,
            },
            sort: true,
            colPos: {
                left: [2, 4, 5, 6],
                center: [1, 3, 7, 8, 9, 10],
                fix: [0]
            },
            aoColumns: [
                {
                    "mDataProp": "MASO"
                },
                {
                    "mRender": function (nRow, aData) {
                        var strHoTen = edu.util.returnEmpty(aData.HODEM) + " " + edu.util.returnEmpty(aData.TEN);
                        return '<span>' + strHoTen + '</span>';
                    }
                },
                {
                    "mDataProp": "NGAYSINH"
                },
                {
                    "mDataProp": "TENLOPHOC"
                },
                {
                    "mDataProp": "TENNGANHHOC"
                },
                {
                    "mDataProp": "MAKHOAHOC"
                },
                {
                    "mDataProp": "TINHTRANGNGUOIHOC"
                }, {
                    "mRender": function (nRow, aData) {
                        var html = '';
                        html += '<span class="lang label label-default" key="">';
                        html += '<a href="#" id="dangky_' + aData.ID + '" class="btnDangKy">';
                        html += '<i class="fa fa-plus-square"></i>';
                        html += '</a>';
                        html + '</span>';
                        return html;
                    }
                }, {
                    "mRender": function (nRow, aData) {
                        var html = '';
                        html += '<span class="lang label label-default" key="">';
                        html += '<a href="#" id="lichsu_' + aData.ID + '" class="btnLichSu">';
                        html += '<i class="fa fa-eye"></i>';
                        html += '</a>';
                        html + '</span>';
                        return html;
                    }
                }, {
                    "mRender": function (nRow, aData) {
                        return '<input id="' + me.html_DT_CDKDV.prefix_id + aData.ID + '" class="' + me.html_DT_CDKDV.chkOne + '" type="checkbox">';
                    }
                }
            ]
        };
        edu.system.loadToTable_data(jsonForm);
        /*III. Callback*/
    },
}