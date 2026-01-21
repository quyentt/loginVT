/*----------------------------------------------
--Author: nnthuong
--Phone: 01692602793
--Date of created: 17/05/2018
--Input: 
--Output:
--API URL: SMS_DoiTuong
--Note:
--Updated by:
--Date of updated:
----------------------------------------------*/
function DoiTuong() { };
DoiTuong.prototype = {
    valid_DT: [],
    html_DT: {},
    input_DT: {},
    init: function () {
        var me = this;
        /*------------------------------------------
		--Discription: Initial system
		-------------------------------------------*/
        edu.system.page_load();
        /*------------------------------------------
		--Discription: config DoiTuong
		-------------------------------------------*/
        me.html_DT = {
            table_id: "tbldata_DT",
            prefix_id: "chkSelect_DT",
            regexp: /chkSelect_DT/g,
            chkOne: "chkSelectOne_DT",
            btn_edit: "btnEditRole_DT",
            btn_save_id: "btnSave",
            btn_save_tl: "Lưu",
        };
        me.input_DT = {
            strNguoiThucHien_Id: "",
            strId: "",

            strNguoiThucHien_Id_Search: "",
            strTuKhoa_Search: "",
            pageIndex_Search: "",
            pageSize_Search: "",
        };
        me.valid_DT = [
			//1-empty, 2-float, 3-int, 4-date, seperated by "#" character...
        ];
        me.getList_DT();
        /*------------------------------------------
		--Discription: Action_main DoiTuong
		--Order: thêm/xóa/sửa/tìm kiếm/tải lại/khác
		-------------------------------------------*/
        $("#btnSave").click(function () {
            var valid = edu.util.checkInputForm_Valid(me.valid_DT);
            if (valid == true) {
                me.save_DT();
            }
        });
        $("#btnDelete").click(function (e) {
            e.preventDefault();
            var selected_id = edu.util.deleteById(me.html_DT);
            $("#btnYes").click(function (e) {
                me.delete_DT(selected_id);
            });
            return false;
        });
        $(document).delegate("." + me.html_DT.btn_edit, "click", function () {
            me.switchTab("tab_2");
            var selected_id = edu.util.updateModal(this, me.html_DT);
            if (selected_id != "") {
                me.input_DT.strId = selected_id;
                me.getDetail_DT(selected_id);
            }
        });
        $("#btnAddnew").click(function () {
            me.switchTab("tab_2");
            me.rewrite();
            me.popup();
        });
        $("#btnList").click(function () {
            me.switchTab("tab_1");
        });
        $("#btnRewrite").click(function () {
            me.rewrite();
        });
        $("#btnCopy").click(function () {
            me.copy();
        });
        $("[id$=chkSelectAll_DT]").on("click", function () {
            edu.util.checkedAll_BgRow(this, me.html_DT);
        });
        $(document).delegate("." + me.html_DT.chkOne, "click", function () {
            edu.util.checkedOne_BgRow(this, me.html_DT);
        });
        $("#btnSearch").click(function () {
            me.getList_DT();
        });
        $("#btnRefresh").click(function () {
            me.getList_DT();
        });
        $("#txtTuKhoa_Search").keypress(function (e) {
            if (e.which == 13) {
                e.preventDefault();
                me.getList_DT();
            }
        });
        /*------------------------------------------
		--Discription: Load Select DoiTuong
		-------------------------------------------*/
    },
    /*------------------------------------------
	--Discription: Hàm chung DoiTuong
	-------------------------------------------*/
    popup: function () {
        $("#btnNotifyModal").remove();
        $("#myModalInput").modal("show");
    },
    rewrite: function () {
        //reset id
        var me = this;
        me.input_DT.strId = "";
        edu.util.createModal(me.html_DT);
        //
        var arrId = ["txtHoTen"];
        edu.util.resetValByArrId(arrId);
    },
    /*------------------------------------------
	--Discription: Danh mục DoiTuong
	-------------------------------------------*/
    save_DT: function () {
        var me = this;
        var obj_notify = {};
        //--Edit
        var obj_save = {
            'action': 'SMS_DoiTuong/KhoiTao',
            
            'strId': me.input_DT.strId,
            'strNguoiThucHien_Id': edu.system.userId,
        };
        //default
        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    if (!edu.util.checkValue(me.input_DT.strId)) {
                        edu.util.alert("Thêm mới thành công!");
                    }
                    else {
                        edu.util.alert("Cập nhật thành công!");
                    }
                    me.getList_DT();
                }
                else {
                    edu.util.alert("Lỗi: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.util.alert("Lỗi (er): " + JSON.stringify(er), "w");
            },
            type: "POST",
            action: obj_save.action,
            
            contentType: true,
            data: obj_save,
            fakedb: [
            ]
        }, false, false, false, null);
    },
    getList_DT: function () {
        var me = this;

        //--Edit
        var obj_list = {
            'action': 'SMS_DoiTuong/LayDanhSach',
            
            'strTinhTrang_Id': "",
            'strNguoiThucHien_Id': "",
            'strTuKhoa': edu.util.getValById(me.input_DT.strTuKhoa_Search),
            'pageIndex': edu.system.pageIndex_default,
            'pageSize': edu.system.pageSize_default,
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    me.dt_DT = data.Data;
                    me.genTable_DT(data.Data, data.Pager);
                }
                else {
                    edu.util.alert("Lỗi: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.util.alert("Lỗi (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_list.action,
            
            contentType: true,
            data: obj_list,
            fakedb: [

            ]
        }, false, false, false, null);
    },
    getDetail_DT: function (strId) {
        var me = this;
        //view data --Edit
        var obj_detail = {
            'action': 'SMS_DoiTuong/LayChiTiet',
            
            'strId': me.input_DT.strId
        }

        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    var mystring = JSON.stringify(data.Data);
                    var json = $.parseJSON(mystring);
                    if (json.length > 0) {
                        me.dt_DT = data.Data;
                        me.viewForm_DT(data.Data[0]);
                    }
                    else {
                        console.log("Lỗi ");
                    }
                }
                else {
                    edu.util.alert("Lỗi: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.util.alert("Lỗi (er): " + JSON.stringify(er), "w");
            },
            type: "GET",
            action: obj_detail.action,
            
            contentType: true,
            data: obj_detail,
            fakedb: [
            ]
        }, false, false, false, null);
    },
    delete_DT: function (Ids) {
        var me = this;
        //--Edit
        var obj_delete = {
            'action': 'SMS_DoiTuong/Xoa',
            
            'strId': Ids,
            'strNguoiThucHien_Id': edu.system.userId,
        }
        //default
        
        edu.system.makeRequest({
            success: function (data) {
                if (data.Success) {
                    edu.util.afterComfirm(me.html_DT);
                    me.getList_DT();
                }
                else {
                    edu.util.alert("Lỗi: " + data.Message, "w");
                }
                
            },
            error: function (er) {
                
                edu.util.alert("Lỗi (er): " + JSON.stringify(er), "w");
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
	--Discription: Generating html on interface DoiTuong
	--ULR:  Modules
	-------------------------------------------*/
    genTable_DT: function (data, iPager) {
        var me = this;
        var jsonForm = {
            strTable_Id: me.html_DT.table_id,
            aaData: data,
            bPaginate: {
                strFuntionName: "main_doc.DoiTuong.getList_DT()",
                iDataRow: iPager,
            },
            sort: true,
            colPos: {
                left: [2, 4, 5, 6],
                center: [1, 3],
                fix: [0]
            },
            aoColumns: [
                {
                    "mDataProp": "MASO"
                }, {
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
                    "mDataProp": "TENNGANHHOC"
                }
            ]
        };
        edu.system.loadToTable_data(jsonForm);
        /*III. Callback*/
    },
    viewForm_DT: function (data) {
        var me = this;
        //call popup --Edit
        me.popup();
        //view data --Edit
        edu.util.viewValById(me.input_DT.strNguoiThucHien_Id, data.strNguoiThucHien_Id);
        edu.util.viewValById(me.input_DT.strId, data.strId);
    }
}